
import { inject, injectable } from "inversify";
import { TYPES } from "../config/ioc.types";

import { ListResponseDto, OrderDto, UpdateOrderDto, CreateOrderModel, OrderFilterParams, PublicDocumentDto, ShareLinkDto, TaxCategoryEnum } from '@pms/types';
import ClientError from "../exceptions/client-error";
import ForbiddenError from "../exceptions/forbidden-error";
import NotFoundError from "../exceptions/not-found-error";

import { notifyAdminOfNewOrder } from "../utils/email/order-notification";
import logger from "../utils/logger";
import { isSmsEnabled, sendSMS } from "../utils/twilio";

import type IUnitOfWork from "../repository/interfaces/iunitofwork.repository";

import { toPublicOrder } from "../utils/public-document";
import { buildShareUrl, generateShareToken } from "../utils/share-token";
import { discountedUnitPrice, payablePrice } from "../utils/variant-pricing";
import { IAccountingPostingService } from "./interfaces/Iaccounting-posting.service";
import { INotificationService } from "./interfaces/Inotification.service";
import { IOrderService } from "./interfaces/Iorder.service";
import { OrderStatus, Prisma, Role } from "@prisma/client";

@injectable()
export class OrderService implements IOrderService {
  constructor(
    @inject(TYPES.IUnitOfWork) private unitOfWork: IUnitOfWork,
    @inject(TYPES.INotificationService) private notificationService: INotificationService,
    @inject(TYPES.IAccountingPostingService) private accountingPosting: IAccountingPostingService
  ) { }

  async getAll(filters?: OrderFilterParams): Promise<ListResponseDto<OrderDto>> {
    return this.unitOfWork.Order.findAll(filters);
  }

  async getByCustomerId(customerId: string): Promise<OrderDto[]> {
    return this.unitOfWork.Order.findByCustomerId(customerId);
  }

  async getById(id: number): Promise<OrderDto | null> {
    const order = await this.unitOfWork.Order.findById(id);
    if (!order) throw new NotFoundError("Order not found");
    return order;
  }

  async getByNumber(orderNumber: string): Promise<OrderDto | null> {
    const order = await this.unitOfWork.Order.findByNumber(orderNumber);
    if (!order) throw new NotFoundError("Order not found");
    return order;
  }

  async createShareLink(id: number, storeCode: string): Promise<ShareLinkDto> {
    const existing = await this.unitOfWork.Order.findById(id);
    if (!existing) throw new NotFoundError("Order not found");
    if (existing.storeCode !== storeCode) throw new ForbiddenError("This order belongs to another store");

    const token = await this.unitOfWork.Order.ensurePublicToken(id, generateShareToken());
    return { token, url: buildShareUrl('order', token) };
  }

  // The token in the URL is the only credential a recipient has, so a bad one must look
  // exactly like a document that does not exist.
  async getPublic(publicToken: string): Promise<PublicDocumentDto> {
    const order = await this.unitOfWork.Order.findByPublicToken(publicToken);
    if (!order) throw new NotFoundError("Document not found");
    return toPublicOrder(order);
  }

  // Every read and write here is batched so the transaction runs a fixed handful of queries
  // however many lines the order has. The database is remote, and the earlier one-query-per-line
  // version timed out on carts of only a few items.
  async create(data: CreateOrderModel, storeCode: string, createdById: string, createdByName: string, tx?: Prisma.TransactionClient): Promise<OrderDto> {
    // Checkout joins its own transaction (order + payment + cart-clear commit together);
    // a direct POST /orders still opens one of its own.
    const run = async (transactionClient: Prisma.TransactionClient) => {
      const orderDate = data.orderDate ? new Date(data.orderDate) : new Date();
      const items = data.items ?? [];
      const variantIds = [...new Set(items.map((item) => item.variantId))];

      const orderItemsToCreate: { productId: number; variantId: number; quantity: number; unitPrice: number; totalPrice: number }[] = [];
      let calculatedTotalAmount = 0;
      let includedTax = 0;

      if (items.length > 0) {
        // Serialise competing sales of the same variants: without this row lock two
        // transactions both read the same stock sum and both pass the check below.
        await transactionClient.$queryRaw`SELECT id FROM "ProductVariant" WHERE id IN (${Prisma.join(variantIds)}) FOR UPDATE`;

        const [variants, stockRows, prices] = await Promise.all([
          transactionClient.productVariant.findMany({
            where: { id: { in: variantIds } },
            include: { product: { select: { name: true } } },
          }),
          transactionClient.stockHistory.groupBy({
            by: ['variantId'],
            where: { variantId: { in: variantIds } },
            _sum: { quantity: true },
          }),
          this.unitOfWork.PriceHistory.getEffectiveOnMany(variantIds, orderDate, transactionClient),
        ]);

        const variantById = new Map(variants.map((variant) => [variant.id, variant] as const));
        const stockByVariant = new Map(stockRows.map((row) => [row.variantId as number, row._sum.quantity ?? 0] as const));

        // Sale prices are tax-inclusive, so the order's tax is the GST portion already inside
        // the line totals - recorded for the invoice, never added on top of the total.
        const taxIds = [...new Set([...prices.values()].map((row) => row.taxId).filter((id): id is string => id != null))];
        const taxRows =
          taxIds.length > 0
            ? await transactionClient.tax.findMany({ where: { id: { in: taxIds } }, select: { id: true, rate: true, category: true } })
            : [];
        // An EXEMPT or ZERO_RATED tax charges nothing whatever rate the row carries - the same
        // rule estimates already apply, so a quote and the sale it becomes agree.
        const taxRateById = new Map(taxRows.map((row) => [row.id, row.category === TaxCategoryEnum.Taxable ? row.rate.toNumber() : 0] as const));

        // Two lines for the same variant compete for the same stock, so the check is on the summed request.
        const requestedByVariant = new Map<number, number>();
        for (const item of items) requestedByVariant.set(item.variantId, (requestedByVariant.get(item.variantId) ?? 0) + item.quantity);

        for (const item of items) {
          const variant = variantById.get(item.variantId);
          if (!variant || variant.deletedAt) {
            throw new NotFoundError(`Product variant with ID ${item.variantId} not found`);
          }
          if (variant.storeCode !== storeCode) {
            throw new ForbiddenError(`Product variant with ID ${item.variantId} does not belong to your store`);
          }

          const label = `${variant.product.name}${variant.sku ? ` (${variant.sku})` : ''}`;
          const availableStock = stockByVariant.get(item.variantId) ?? 0;
          const requested = requestedByVariant.get(item.variantId) ?? item.quantity;
          if (availableStock < requested) {
            throw new ClientError(`Insufficient stock for ${label}. Requested: ${requested}, Available: ${availableStock}`);
          }

          const priceRow = prices.get(item.variantId);
          if (!priceRow) {
            throw new ClientError(`No price found for ${label}. Please set a price before selling it.`);
          }
          // The ledger row's own discount is part of the price, so the charged unit price
          // already has it applied - the POS line preview computes the same number.
          const payable = payablePrice(
            {
              effectiveFrom: new Date(priceRow.effectiveFrom),
              effectiveTo: priceRow.effectiveTo != null ? new Date(priceRow.effectiveTo) : null,
              sellingPrice: priceRow.sellingPrice,
              wholesalePrice: priceRow.wholesalePrice,
              costPrice: priceRow.costPrice,
              compareAtPrice: priceRow.compareAtPrice,
              purchaseTaxType: priceRow.purchaseTaxType,
              wholesaleTaxType: priceRow.wholesaleTaxType,
              saleTaxType: priceRow.saleTaxType,
              taxId: priceRow.taxId,
              discountType: priceRow.discountType,
              discountValue: priceRow.discountValue,
            },
            variant.isOffer
          ) as number;
          // The price actually charged decides which tax type applies: billing at the wholesale
          // price goes by the wholesale tax type, not the retail one - a wholesale price entered
          // ex-GST must have GST added however the retail price was typed.
          const usedWholesale = variant.isOffer && priceRow.wholesalePrice != null;
          const taxType = usedWholesale ? priceRow.wholesaleTaxType : priceRow.saleTaxType;
          const rate = priceRow.taxId ? (taxRateById.get(priceRow.taxId) ?? 0) : 0;

          // An ex-GST ledger price becomes inclusive at the till: the customer pays price plus
          // GST, and from here on every stored price is tax-inclusive - one convention for every
          // reader downstream (posting, the invoice, the GST decoration on reads).
          const discounted = discountedUnitPrice(payable, priceRow.discountType, priceRow.discountValue);
          const ledgerPrice = taxType === 'WithoutTax' && rate > 0 ? Math.round(discounted * (1 + rate / 100) * 100) / 100 : discounted;

          // A converted quotation carries the price it promised the customer. It comes from the
          // stored estimate rather than the request body, so honouring it is not the same as
          // letting a caller name its own price - and a quote whose price moved on conversion
          // would not be a quote.
          const unitPrice = item.unitPriceOverride != null && item.unitPriceOverride >= 0 ? item.unitPriceOverride : ledgerPrice;
          const totalPrice = unitPrice * item.quantity;
          calculatedTotalAmount += totalPrice;

          if (rate > 0) includedTax += (totalPrice * rate) / (100 + rate);

          orderItemsToCreate.push({ productId: variant.productId, variantId: item.variantId, quantity: item.quantity, unitPrice, totalPrice });
        }
      }

      // GST wants consecutive invoice serials, and the old date-plus-random format could also
      // collide on a busy day. The advisory lock serialises concurrent creates on the caller's
      // transaction, so two tills cannot draw the same number; it releases on commit. One
      // sequence covers all stores for now - with a second store, each needs its own prefix.
      const lockKey = `order:number:${storeCode}`;
      await transactionClient.$executeRaw`SELECT pg_advisory_xact_lock(hashtext(${lockKey}))`;
      const orderNumber = await this.nextInvoiceNumber(transactionClient);
      const discount = data.discount || 0;
      const tax = Math.round(includedTax * 100) / 100;
      const shippingCost = data.shippingCost || 0;
      const grandTotal = calculatedTotalAmount + shippingCost - discount;
      if (grandTotal < 0) {
        throw new ClientError('The discount cannot be larger than the order total.');
      }

      const order = await transactionClient.order.create({
        data: {
          storeCode,
          orderNumber,
          customerId: data.customerId,
          orderDate,
          totalAmount: calculatedTotalAmount,
          discount,
          tax,
          shippingCost,
          grandTotal,
          status: data.status || OrderStatus.PENDING,
          isInterState: data.isInterState === true,
          notes: data.notes || null,
          deliveredAt: data.status === OrderStatus.DELIVERED ? orderDate : null,
          createdById,
          createdByName,
        },
      });

      if (orderItemsToCreate.length > 0) {
        await transactionClient.orderItem.createMany({
          data: orderItemsToCreate.map((item) => ({
            storeCode,
            orderId: order.id,
            orderNumber,
            productId: item.productId,
            variantId: item.variantId,
            quantity: item.quantity,
            unitPrice: item.unitPrice,
            totalPrice: item.totalPrice,
          })),
        });

        await transactionClient.stockHistory.createMany({
          data: orderItemsToCreate.map((item) => ({
            productId: item.productId,
            variantId: item.variantId,
            storeCode,
            createdById,
            quantity: -item.quantity,
            reason: `Order #${orderNumber}`,
          })),
        });
      }

      // Posted on the same client as the sale, so the books and the sale commit together.
      // A store with no chart of accounts posts nothing and still sells.
      await this.accountingPosting.postSale(order.id, storeCode, createdById, transactionClient);

      return order;
    };

    const order = tx ? await run(tx) : await this.unitOfWork.transaction(run);

    // Fired only after the transaction has committed, and never awaited: the admin's copy of
    // the order must not be able to slow a sale down or roll one back. The decorated order is
    // loaded once here and shared, instead of each task re-reading the full tree.
    void (async () => {
      const fullOrder = await this.unitOfWork.Order.findById(order.id).catch(() => null);
      if (!fullOrder) return;
      void this.notifyAdmin(fullOrder);
      void this.raiseOrderNotifications(fullOrder, storeCode, [...new Set((data.items ?? []).map((item) => item.variantId))]);
      void this.sendBillSms(fullOrder);
    })();

    return order;
  }

  // Texts the bill summary to the customer's phone. Fire-and-forget like notifyAdmin: a missing
  // phone, unset Twilio credentials or a provider error must never surface on the sale itself.
  private async sendBillSms(order: OrderDto): Promise<void> {
    try {
      if (!isSmsEnabled()) return;
      const details = order as unknown as {
        customer?: { phone?: string | null } | null;
        store?: { name?: string | null } | null;
        items?: { quantity?: number }[];
      } | null;
      const phone = details?.customer?.phone;
      if (!phone) return;

      const money = (value: number) => `Rs ${Number(value ?? 0).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
      const quantity = (details?.items ?? []).reduce((sum, item) => sum + (item.quantity ?? 0), 0);
      const body = [
        `${details?.store?.name || 'Your store'}: Bill ${order.orderNumber}`,
        `${quantity} item${quantity === 1 ? '' : 's'}, total ${money(order.grandTotal)}.`,
        order.discount > 0 ? `Discount ${money(order.discount)}.` : '',
        order.tax > 0 ? `Incl. GST ${money(order.tax)}.` : '',
        'Thank you for shopping with us!',
      ]
        .filter(Boolean)
        .join(' ');

      await sendSMS(phone, body);
    } catch (error) {
      logger.error('bill sms failed', { orderId: order.id, error: (error as Error)?.message });
    }
  }

  // In-app counterpart to notifyAdmin: the new order itself, plus a warning for any variant the
  // sale has just pushed to or below its low-stock threshold.
  private async raiseOrderNotifications(order: OrderDto, storeCode: string, variantIds: number[]): Promise<void> {
    try {
      await this.notificationService.notifyOrderPlaced(order);
      if (variantIds.length === 0) return;

      // Scoped to the variants this sale touched: checking the whole store's stock on every
      // sale loaded every variant and summed every stockHistory row.
      const lowStock = await this.unitOfWork.Product.findLowStock(storeCode, variantIds.length, variantIds);
      for (const variant of lowStock.data ?? []) {
        await this.notificationService.notifyLowStock({
          storeCode,
          variantId: variant.id,
          variantName: variant.name,
          sku: variant.sku,
          stock: variant.stock,
          threshold: variant.lowStockThreshold,
        });
      }
    } catch (error) {
      logger.error('order in-app notification failed', { orderId: order.id, error: (error as Error)?.message });
    }
  }

  private async notifyAdmin(order: OrderDto): Promise<void> {
    try {
      // Stores rarely have their own inbox on file, so the store's admin user stands in for it.
      let fallbackRecipient: string | undefined;
      if (!(order as { store?: { email?: string | null } }).store?.email) {
        const admins = await this.unitOfWork.User.findAll({ storeCode: order.storeCode, role: Role.ADMIN, recordPerPage: 5 });
        fallbackRecipient = (admins.data ?? []).find((admin) => !!admin.email)?.email ?? undefined;
      }

      await notifyAdminOfNewOrder(order, fallbackRecipient);
    } catch (error) {
      logger.error('order notification failed', { orderId: order.id, error: (error as Error)?.message });
    }
  }

  async update(id: number, data: UpdateOrderDto, storeCode?: string): Promise<OrderDto> {
    const existing = await this.unitOfWork.Order.findById(id);
    if (!existing) throw new NotFoundError("Order not found");
    if (storeCode && existing.storeCode !== storeCode) throw new ForbiddenError("This order belongs to another store");
    return this.unitOfWork.Order.update(id, data);
  }

  // The one field a dispatcher moves day to day, so it gets its own path: no totals, no items,
  // nothing else can ride along with it.
  async updateStatus(id: number, status: OrderStatus, storeCode?: string): Promise<OrderDto> {
    const existing = await this.unitOfWork.Order.findById(id);
    if (!existing) throw new NotFoundError("Order not found");
    if (storeCode && existing.storeCode !== storeCode) throw new ForbiddenError("This order belongs to another store");
    if (existing.status === status) return existing;

    // Leaving the sold pool (cancel/return) hands the units back; nothing else moves stock here.
    const DEAD_STATES: OrderStatus[] = [OrderStatus.CANCELLED, OrderStatus.RETURNED];
    const restock = DEAD_STATES.includes(status) && !DEAD_STATES.includes(existing.status);

    // A live return has already claimed (or restocked) some of these units, so the whole-order
    // restock would hand the same stock back twice. Those orders settle through their returns.
    if (restock) {
      const activeReturns = await this.unitOfWork.OrderReturn.countActiveByOrder(id);
      if (activeReturns > 0) {
        throw new ClientError('This order has return requests; settle or cancel those instead of cancelling the whole order');
      }
    }

    const updated = await this.unitOfWork.transaction(async (transactionClient) => {
      if (restock) {
        const items = await transactionClient.orderItem.findMany({ where: { orderId: id } });
        if (items.length > 0) {
          await transactionClient.stockHistory.createMany({
            data: items.map((item) => ({
              productId: item.productId,
              variantId: item.variantId,
              storeCode: existing.storeCode,
              createdById: existing.createdById ?? existing.customerId,
              quantity: item.quantity,
              reason: `Order #${existing.orderNumber} ${status.toLowerCase()}`,
            })),
          });
        }
      }
      return transactionClient.order.update({
        where: { id },
        data: { status, ...(status === OrderStatus.DELIVERED && !existing.deliveredAt && { deliveredAt: new Date() }) },
      });
    });

    void this.notificationService.notifyOrderStatusChanged(updated, existing.status);
    return updated;
  }

  async delete(id: number, storeCode?: string): Promise<OrderDto> {
    const existing = await this.unitOfWork.Order.findById(id);
    if (!existing) throw new NotFoundError("Order not found");
    if (storeCode && existing.storeCode !== storeCode) throw new ForbiddenError("This order belongs to another store");
    return this.unitOfWork.Order.delete(id);
  }

  /** The next serial in the INV- sequence. Pre-accounting ORD- numbers are left out of the scan. */
  private async nextInvoiceNumber(transactionClient: Prisma.TransactionClient): Promise<string> {
    const last = await transactionClient.order.findFirst({
      where: { orderNumber: { startsWith: 'INV-' } },
      orderBy: { id: 'desc' },
      select: { orderNumber: true },
    });
    const lastSequence = last ? Number(last.orderNumber.match(/(\d+)$/)?.[1] ?? 0) : 0;
    return `INV-${String(lastSequence + 1).padStart(5, '0')}`;
  }
}
