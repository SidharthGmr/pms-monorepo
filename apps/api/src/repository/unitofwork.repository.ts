import { Prisma } from "@prisma/client";
import prisma from "../config/prisma";
import { container } from "../config/ioc.config";
import IUnitOfWork from "./interfaces/iunitofwork.repository";
import { IUserRepository } from "./interfaces/iuser.repository";
import { TYPES } from "../config/ioc.types";
import { IAccountRepository } from "./interfaces/iaccount.repository";
import { ICategoryRepository } from "./interfaces/icategory.repository";
import { IProductRepository } from "./interfaces/iproduct.repository";
import { IProductVariantRepository } from "./interfaces/iproduct-variant.repository";
import { IStaffRepository } from "./interfaces/istaff.repository";
import { IOrderRepository } from "./interfaces/iorder.repository";
import { IOrderReturnRepository } from "./interfaces/iorder-return.repository";
import { IOrderItemRepository } from "./interfaces/iorder-item.repository";
import { IPaymentRepository } from "./interfaces/ipayment.repository";
import { IDashboardRepository } from "./interfaces/idashboard.repository";
import { IBrandNameRepository } from "./interfaces/ibrand-name.repository";
import { IStoreRepository } from "./interfaces/istore.repository";
import { IPurchaseRepository } from "./interfaces/ipurchase.repository";
import { ISupplierRepository } from "./interfaces/isupplier.repository";
import { IUserSessionRepository } from "./interfaces/iuser-session.repository";
import { IMasterAttributeRepository } from "./interfaces/imaster-attribute.repository";
import { IMasterEntryRepository } from "./interfaces/imaster-entry.repository";
import { IPriceHistoryRepository } from "./interfaces/iprice-history.repository";
import { IContactMessageRepository } from "./interfaces/icontact-message.repository";
import { IEmailTemplateRepository } from "./interfaces/iemail-template.repository";
import { ISettingRepository } from "./interfaces/isetting.repository";
import { ISubscriberRepository } from "./interfaces/isubscriber.repository";
import { INotificationRepository } from "./interfaces/inotification.repository";
import { ITaxRepository } from "./interfaces/itax.repository";
import { IEstimateRepository } from "./interfaces/iestimate.repository";
import { IExpenseRepository } from "./interfaces/iexpense.repository";
import { ILedgerAccountRepository } from "./interfaces/iledger-account.repository";
import { IJournalEntryRepository } from "./interfaces/ijournal-entry.repository";
import { IFinancialYearRepository } from "./interfaces/ifinancial-year.repository";

export default class UnitOfWork implements IUnitOfWork {
  public User: IUserRepository;
  public Account: IAccountRepository;
  public Category: ICategoryRepository;
  public Product: IProductRepository;
  public ProductVariant: IProductVariantRepository;
  public Staff: IStaffRepository;
  public Order: IOrderRepository;
  public OrderReturn: IOrderReturnRepository;
  public OrderItem: IOrderItemRepository;
  public Payment: IPaymentRepository;
  public Dashboard: IDashboardRepository;
  public BrandName: IBrandNameRepository;
  public Store: IStoreRepository;
  public Purchase: IPurchaseRepository;
  public Supplier: ISupplierRepository;
  public UserSession: IUserSessionRepository;
  public MasterAttribute: IMasterAttributeRepository;
  public MasterEntry: IMasterEntryRepository;
  public PriceHistory: IPriceHistoryRepository;
  public ContactMessage: IContactMessageRepository;
  public EmailTemplate: IEmailTemplateRepository;
  public Setting: ISettingRepository;
  public Subscriber: ISubscriberRepository;
  public Notification: INotificationRepository;
  public Tax: ITaxRepository;
  public Estimate: IEstimateRepository;
  public Expense: IExpenseRepository;
  public LedgerAccount: ILedgerAccountRepository;
  public JournalEntry: IJournalEntryRepository;
  public FinancialYear: IFinancialYearRepository;

  constructor(
    user = container.get<IUserRepository>(TYPES.IUserRepository),
    account = container.get<IAccountRepository>(TYPES.IAccountRepository),
    category = container.get<ICategoryRepository>(TYPES.ICategoryRepository),
    product = container.get<IProductRepository>(TYPES.IProductRepository),
    productVariant = container.get<IProductVariantRepository>(TYPES.IProductVariantRepository),
    staff = container.get<IStaffRepository>(TYPES.IStaffRepository),
    order = container.get<IOrderRepository>(TYPES.IOrderRepository),
    orderReturn = container.get<IOrderReturnRepository>(TYPES.IOrderReturnRepository),
    orderItem = container.get<IOrderItemRepository>(TYPES.IOrderItemRepository),
    payment = container.get<IPaymentRepository>(TYPES.IPaymentRepository),
    dashboard = container.get<IDashboardRepository>(TYPES.IDashboardRepository),
    brandName = container.get<IBrandNameRepository>(TYPES.IBrandNameRepository),
    store = container.get<IStoreRepository>(TYPES.IStoreRepository),
    purchase = container.get<IPurchaseRepository>(TYPES.IPurchaseRepository),
    supplier = container.get<ISupplierRepository>(TYPES.ISupplierRepository),
    userSession = container.get<IUserSessionRepository>(TYPES.IUserSessionRepository),
    masterAttribute = container.get<IMasterAttributeRepository>(TYPES.IMasterAttributeRepository),
    masterEntry = container.get<IMasterEntryRepository>(TYPES.IMasterEntryRepository),
    priceHistory = container.get<IPriceHistoryRepository>(TYPES.IPriceHistoryRepository),
    contactMessage = container.get<IContactMessageRepository>(TYPES.IContactMessageRepository),
    emailTemplate = container.get<IEmailTemplateRepository>(TYPES.IEmailTemplateRepository),
    setting = container.get<ISettingRepository>(TYPES.ISettingRepository),
    subscriber = container.get<ISubscriberRepository>(TYPES.ISubscriberRepository),
    notification = container.get<INotificationRepository>(TYPES.INotificationRepository),
    tax = container.get<ITaxRepository>(TYPES.ITaxRepository),
    estimate = container.get<IEstimateRepository>(TYPES.IEstimateRepository),
    expense = container.get<IExpenseRepository>(TYPES.IExpenseRepository),
    ledgerAccount = container.get<ILedgerAccountRepository>(TYPES.ILedgerAccountRepository),
    journalEntry = container.get<IJournalEntryRepository>(TYPES.IJournalEntryRepository),
    financialYear = container.get<IFinancialYearRepository>(TYPES.IFinancialYearRepository),
  ) {
    this.User = user;
    this.Account = account;
    this.Category = category;
    this.Product = product;
    this.ProductVariant = productVariant;
    this.Staff = staff;
    this.Order = order;
    this.OrderReturn = orderReturn;
    this.OrderItem = orderItem;
    this.Payment = payment;
    this.Dashboard = dashboard;
    this.BrandName = brandName;
    this.Store = store;
    this.Purchase = purchase;
    this.Supplier = supplier;
    this.UserSession = userSession;
    this.MasterAttribute = masterAttribute;
    this.MasterEntry = masterEntry;
    this.PriceHistory = priceHistory;
    this.ContactMessage = contactMessage;
    this.EmailTemplate = emailTemplate;
    this.Setting = setting;
    this.Subscriber = subscriber;
    this.Notification = notification;
    this.Tax = tax;
    this.Estimate = estimate;
    this.Expense = expense;
    this.LedgerAccount = ledgerAccount;
    this.JournalEntry = journalEntry;
    this.FinancialYear = financialYear;
  }
  // async transaction<T>(callback: (prisma: Prisma.TransactionClient) => Promise<T>): Promise<T> {
  //   return prisma.$transaction(async (transactionClient) => {
  //     return callback(transactionClient);
  //   });
  // }
  // Prisma's defaults (maxWait 2s / timeout 5s) are too tight for this app: the
  // database is remote, so a handful of sequential queries inside one interactive
  // transaction can exceed 5s and fail with "Transaction already closed".
  // Callers can still override either value.
  async transaction<T>(
    callback: (prisma: Prisma.TransactionClient) => Promise<T>,
    options?: { maxWait?: number; timeout?: number }
  ): Promise<T> {
    return prisma.$transaction(callback, {
      maxWait: options?.maxWait ?? 10_000,
      timeout: options?.timeout ?? 20_000,
    });
  }

}


