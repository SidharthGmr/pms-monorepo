import { container } from "../config/ioc.config";
import { TYPES } from "../config/ioc.types";
import { IAccountService } from "./interfaces/Iaccount.service";
import IUnitOfService from "./interfaces/iunitof.service";
import { IUserService } from "./interfaces/Iuser.service";
import { ICategoryService } from "./interfaces/Icategory.service";
import { IProductService } from "./interfaces/Iproduct.service";
import { IProductVariantService } from "./interfaces/Iproduct-variant.service";
import { IStaffService } from "./interfaces/Istaff.service";
import { IOrderService } from "./interfaces/Iorder.service";
import { IOrderReturnService } from "./interfaces/Iorder-return.service";
import { IOrderItemService } from "./interfaces/Iorder-item.service";
import { IPaymentService } from "./interfaces/Ipayment.service";
import { IDashboardService } from "./interfaces/Idashboard.service";
import { IBrandNameService } from "./interfaces/Ibrand-name.service";
import { IStoreService } from "./interfaces/Istore.service";
import { IPurchaseService } from "./interfaces/ipurchase.service";
import { ISupplierService } from "./interfaces/Isupplier.service";
import { IUserSessionService } from "./interfaces/Iuser-session.service";
import { IMasterAttributeService } from "./interfaces/Imaster-attribute.service";
import { IMasterEntryService } from "./interfaces/Imaster-entry.service";
import { IPriceHistoryService } from "./interfaces/Iprice-history.service";
import { IContactMessageService } from "./interfaces/Icontact-message.service";
import { IEmailTemplateService } from "./interfaces/Iemail-template.service";
import { ISettingService } from "./interfaces/Isetting.service";
import { ISubscriberService } from "./interfaces/Isubscriber.service";
import { INotificationService } from "./interfaces/Inotification.service";
import { ITaxService } from "./interfaces/Itax.service";
import { IEstimateService } from "./interfaces/Iestimate.service";
import { IExpenseService } from "./interfaces/Iexpense.service";
import { ILedgerAccountService } from "./interfaces/Iledger-account.service";
import { IJournalEntryService } from "./interfaces/Ijournal-entry.service";
import { IFinancialYearService } from "./interfaces/Ifinancial-year.service";
import { IAccountingPostingService } from "./interfaces/Iaccounting-posting.service";

export default class UnitOfService implements IUnitOfService {
  public User: IUserService;
  public Account: IAccountService;
  public Category: ICategoryService;
  public Product: IProductService;
  public ProductVariant: IProductVariantService;
  public Staff: IStaffService;
  public Order: IOrderService;
  public OrderReturn: IOrderReturnService;
  public OrderItem: IOrderItemService;
  public Payment: IPaymentService;
  public Dashboard: IDashboardService;
  public BrandName: IBrandNameService;
  public Store: IStoreService;
  public Purchase: IPurchaseService;
  public Supplier: ISupplierService;
  public UserSession: IUserSessionService;
  public MasterAttribute: IMasterAttributeService;
  public MasterEntry: IMasterEntryService;
  public PriceHistory: IPriceHistoryService;
  public ContactMessage: IContactMessageService;
  public EmailTemplate: IEmailTemplateService;
  public Setting: ISettingService;
  public Subscriber: ISubscriberService;
  public Notification: INotificationService;
  public Tax: ITaxService;
  public Estimate: IEstimateService;
  public Expense: IExpenseService;
  public LedgerAccount: ILedgerAccountService;
  public JournalEntry: IJournalEntryService;
  public FinancialYear: IFinancialYearService;
  public AccountingPosting: IAccountingPostingService;

  constructor(
    user = container.get<IUserService>(TYPES.IUserService),
    account = container.get<IAccountService>(TYPES.IAccountService),
    category = container.get<ICategoryService>(TYPES.ICategoryService),
    product = container.get<IProductService>(TYPES.IProductService),
    productVariant = container.get<IProductVariantService>(TYPES.IProductVariantService),
    staff = container.get<IStaffService>(TYPES.IStaffService),
    order = container.get<IOrderService>(TYPES.IOrderService),
    orderReturn = container.get<IOrderReturnService>(TYPES.IOrderReturnService),
    orderItem = container.get<IOrderItemService>(TYPES.IOrderItemService),
    payment = container.get<IPaymentService>(TYPES.IPaymentService),
    dashboard = container.get<IDashboardService>(TYPES.IDashboardService),
    brandName = container.get<IBrandNameService>(TYPES.IBrandNameService),
    store = container.get<IStoreService>(TYPES.IStoreService),
    purchase = container.get<IPurchaseService>(TYPES.IPurchaseService),
    supplier = container.get<ISupplierService>(TYPES.ISupplierService),
    userSession = container.get<IUserSessionService>(TYPES.IUserSessionService),
    masterAttribute = container.get<IMasterAttributeService>(TYPES.IMasterAttributeService),
    masterEntry = container.get<IMasterEntryService>(TYPES.IMasterEntryService),
    priceHistory = container.get<IPriceHistoryService>(TYPES.IPriceHistoryService),
    contactMessage = container.get<IContactMessageService>(TYPES.IContactMessageService),
    emailTemplate = container.get<IEmailTemplateService>(TYPES.IEmailTemplateService),
    setting = container.get<ISettingService>(TYPES.ISettingService),
    subscriber = container.get<ISubscriberService>(TYPES.ISubscriberService),
    notification = container.get<INotificationService>(TYPES.INotificationService),
    tax = container.get<ITaxService>(TYPES.ITaxService),
    estimate = container.get<IEstimateService>(TYPES.IEstimateService),
    expense = container.get<IExpenseService>(TYPES.IExpenseService),
    ledgerAccount = container.get<ILedgerAccountService>(TYPES.ILedgerAccountService),
    journalEntry = container.get<IJournalEntryService>(TYPES.IJournalEntryService),
    financialYear = container.get<IFinancialYearService>(TYPES.IFinancialYearService),
    accountingPosting = container.get<IAccountingPostingService>(TYPES.IAccountingPostingService),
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
    this.AccountingPosting = accountingPosting;
  }
}
