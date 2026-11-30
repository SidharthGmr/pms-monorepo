import { Prisma, Status } from '@prisma/client';
import prisma from '../config/prisma';
import { ListResponseDto, ProductResponseDto, LowStockItemDto, ProductFilterParams } from '@pms/types';
import { IProductRepository } from './interfaces/iproduct.repository';



const SORTABLE_COLUMNS = new Set(['name', 'createdAt', 'updatedAt', 'displayOrder', 'id']);

const productSelect = {
  id: true,
  name: true,
  parentId: true,
  slug: true,
  hsnCode: true,
  description: true,
  images: true,
  storeCode: true,
  status: true,
  displayOrder: true,
  createdById: true,
  updatedById: true,
  createdAt: true,
  updatedAt: true,
  category: { select: { id: true, name: true } },
  brandName: { select: { id: true, name: true } },
} satisfies Prisma.productSelect;
export class ProductRepository implements IProductRepository {


  async findAll(
    filters?: ProductFilterParams,
    page = 1,
    limit = 10,
    sortBy = 'createdAt',
    sortOrder: 'asc' | 'desc' = 'desc'
  ): Promise<ListResponseDto<ProductResponseDto>> {
    const column = SORTABLE_COLUMNS.has(sortBy) ? sortBy : 'createdAt';
    const direction: Prisma.SortOrder = sortOrder === 'asc' ? 'asc' : 'desc';
    const where: Prisma.productWhereInput = {};

    if (filters) {
      page = filters.page ?? page;
      limit = filters.recordPerPage ?? limit;

      if (filters.search) {
        where.OR = [
          { name: { contains: filters.search, mode: 'insensitive' } },
          { slug: { contains: filters.search, mode: 'insensitive' } },
          { variants: { some: { sku: { contains: filters.search, mode: 'insensitive' }, deletedAt: null } } },
        ];
      }


      if (filters.storeCode !== undefined) where.storeCode = filters.storeCode;
      if (filters.categoryId != null) where.categoryId = Number(filters.categoryId);
      if (filters.brandNameId != null) where.brandNameId = Number(filters.brandNameId);
      if (filters.storeId !== undefined) where.store = { id: filters.storeId };
      if (filters.createdById !== undefined) where.createdById = filters.createdById;

      if (filters.startDate != null || filters.endDate != null) {
        where.createdAt = {
          ...(filters.startDate != null && { gte: new Date(filters.startDate) }),
          ...(filters.endDate != null && { lte: new Date(filters.endDate) }),
        };
      }
    }

    const showAll = filters?.showAllRecords === true;

    if (filters?.status != null) {
      where.status = filters.status as Status;
    } else if (!showAll) {
      where.NOT = { status: Status.Trash };
    }

    const skip = showAll ? undefined : (page - 1) * limit;
    const take = showAll ? undefined : limit;

    const [data, total] = await Promise.all([prisma.product.findMany({
      where, orderBy: [{ [column]: direction }, { id: 'desc' }],
      ...(skip !== undefined && { skip }),
      ...(take !== undefined && { take }),
      select: productSelect,
    }),
    prisma.product.count({ where }),
    ]);

    ;

    return { totalRecord: total, data };
  }


  // Stock is not a column: it is the running sum of every stockHistory row for a variant, the
  // same way the checkout computes availability. Variants are the sellable unit, so the report
  // lists variants rather than products.
  async findLowStock(storeCode: string, limit = 20, variantIds?: number[]): Promise<ListResponseDto<LowStockItemDto>> {
    // variantIds scopes the check to just-sold variants (the per-sale path); without it the
    // report scans the whole store, which is fine for the occasional report page only.
    if (variantIds && variantIds.length === 0) return { totalRecord: 0, data: [] };
    const variants = await prisma.productVariant.findMany({
      where: { storeCode, deletedAt: null, product: { deletedAt: null }, ...(variantIds ? { id: { in: variantIds } } : {}) },
      select: {
        id: true,
        productId: true,
        name: true,
        sku: true,
        images: true,
        lowStockThreshold: true,
        product: { select: { name: true, images: true } },
      },
    });

    if (variants.length === 0) return { totalRecord: 0, data: [] };

    const sums = await prisma.stockHistory.groupBy({
      by: ['variantId'],
      where: { variantId: { in: variants.map((variant) => variant.id) } },
      _sum: { quantity: true },
    });
    const stockByVariant = new Map(sums.map((row) => [row.variantId as number, row._sum.quantity ?? 0] as const));

    const low = variants
      .map((variant) => ({
        id: variant.id,
        productId: variant.productId,
        name: variant.name || variant.product.name,
        sku: variant.sku,
        stock: stockByVariant.get(variant.id) ?? 0,
        lowStockThreshold: variant.lowStockThreshold,
        images: variant.images?.length ? variant.images : (variant.product.images ?? []),
      }))
      .filter((variant) => variant.stock <= variant.lowStockThreshold)
      // Emptiest first, so whatever is already out of stock leads the list.
      .sort((a, b) => a.stock - b.stock || a.name.localeCompare(b.name));

    return { totalRecord: low.length, data: low.slice(0, limit) };
  }

  async findById(id: number): Promise<ProductResponseDto | null> {
    const product = await prisma.product.findUnique({ where: { id }, select: productSelect });
    if (!product) return null;
    return product;
  }

  async delete(id: number, userId: string): Promise<ProductResponseDto> {
    return prisma.product.update({
      where: { id },
      data: {
        status: Status.Trash,
        deletedById: userId,
        deletedAt: new Date()
      }
    });
  }

}
