import { Prisma } from "@prisma/client";
import { IUserRepository } from "./iuser.repository";
import { IAccountRepository } from "./iaccount.repository";
import { ICategoryRepository } from "./icategory.repository";
import { IProductRepository } from "./iproduct.repository";
import { IProductVariantRepository } from "./iproduct-variant.repository";
import { IStaffRepository } from "./istaff.repository";
import { IOrderRepository } from "./iorder.repository";
import { IOrderReturnRepository } from "./iorder-return.repository";
import { IOrderItemRepository } from "./iorder-item.repository";
import { IPaymentRepository } from "./ipayment.repository";
import { IDashboardRepository } from "./idashboard.repository";
import { IBrandNameRepository } from "./ibrand-name.repository";
import { IStoreRepository } from "./istore.repository";
import { IPurchaseRepository } from "./ipurchase.repository";
import { ISupplierRepository } from "./isupplier.repository";
import { IUserSessionRepository } from "./iuser-session.repository";
import { IMasterAttributeRepository } from "./imaster-attribute.repository";
import { IMasterEntryRepository } from "./imaster-entry.repository";
import { IPriceHistoryRepository } from "./iprice-history.repository";
import { IContactMessageRepository } from "./icontact-message.repository";
import { IEmailTemplateRepository } from "./iemail-template.repository";
import { ISettingRepository } from "./isetting.repository";
import { ISubscriberRepository } from "./isubscriber.repository";
import { INotificationRepository } from "./inotification.repository";
import { ITaxRepository } from "./itax.repository";
import { IEstimateRepository } from "./iestimate.repository";
import { IExpenseRepository } from "./iexpense.repository";
import { ILedgerAccountRepository } from "./iledger-account.repository";
import { IJournalEntryRepository } from "./ijournal-entry.repository";
import { IFinancialYearRepository } from "./ifinancial-year.repository";

export default interface IUnitOfWork {
  User: IUserRepository;
  Account: IAccountRepository;
  Category: ICategoryRepository;
  Product: IProductRepository;
  ProductVariant: IProductVariantRepository;
  Staff: IStaffRepository;
  Order: IOrderRepository;
  OrderReturn: IOrderReturnRepository;
  OrderItem: IOrderItemRepository;
  Payment: IPaymentRepository;
  Dashboard: IDashboardRepository;
  BrandName: IBrandNameRepository;
  Store: IStoreRepository;
  Purchase: IPurchaseRepository;
  Supplier: ISupplierRepository;
  UserSession: IUserSessionRepository;
  MasterAttribute: IMasterAttributeRepository;
  MasterEntry: IMasterEntryRepository;
  PriceHistory: IPriceHistoryRepository;
  ContactMessage: IContactMessageRepository;
  EmailTemplate: IEmailTemplateRepository;
  Setting: ISettingRepository;
  Subscriber: ISubscriberRepository;
  Notification: INotificationRepository;
  Tax: ITaxRepository;
  Estimate: IEstimateRepository;
  Expense: IExpenseRepository;
  LedgerAccount: ILedgerAccountRepository;
  JournalEntry: IJournalEntryRepository;
  FinancialYear: IFinancialYearRepository;

  /**
   * Executes a set of operations within a database transaction.
   *
   * @param callback - A function that receives a Prisma transaction client and performs database operations.
   * @returns A promise that resolves to the result of the transaction.
   */
  transaction<T>(
    callback: (prisma: Prisma.TransactionClient) => Promise<T>,
    options?: { maxWait?: number; timeout?: number }
  ): Promise<T>;

  // transaction<T>(
  //   callback: (prisma: Prisma.TransactionClient) => Promise<T>
  // ): Promise<T>;
}
