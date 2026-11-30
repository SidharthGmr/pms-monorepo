import {
  Bell,
  BookOpen,
  BookText,
  Library,
  Receipt,
  Wallet,
  Boxes,
  FileText,
  Images,
  Inbox,
  ScanBarcode,
  MailPlus,
  FolderTree,
  History,
  LayoutDashboard,
  List,
  Package,
  PackagePlus,
  Percent,
  Settings2,
  ShoppingBag,
  Store,
  Tags,
  Truck,
  UserCircle,
  UserCog,
  Undo2,
  Users,
  TrendingUp,
  Layers,
  ListChecks,
} from 'lucide-react';
import { Roles } from '@pms/types';

export interface SideBarMenuDto {
  id: string;
  title: string;
  icon: any; // React component
  url: string;
  class?: string;
  /** Section heading the item is listed under; items without one go into a trailing unlabelled section. */
  group?: string;
  submenu?: SideBarSubMenuDto[];
  isActive?: boolean;
  role: string[];
}
export interface SideBarSubMenuDto {
  id: string;
  title: string;
  icon: any;
  url: string;
  class?: string;
  subsubmenu?: SideBarSubSubMenuDto[];
  role: string[];
  isActive?: boolean;
}

export interface SideBarSubSubMenuDto {
  id: string;
  title: string;
  icon: any;
  url: string;
  class?: string;
  role: string[];
  isActive?: boolean;
}

export const SideBarMenu: SideBarMenuDto[] = [
  {
    id: 'dashboard',
    title: 'Dashboard',
    icon: LayoutDashboard,
    url: '/admin',
    group: 'Overview',
    isActive: false,
    role: [Roles.ADMIN],
  },
  {
    id: 'catalog-setup',
    title: 'Catalog Setup',
    icon: Settings2,
    url: '',
    group: 'Catalog',
    role: [Roles.ADMIN],
    isActive: true,
    submenu: [
      {
        id: 'brand-names',
        title: 'Brands',
        icon: Tags,
        url: '/admin/brand-names/',
        role: [Roles.ADMIN],
        isActive: false,
      },
      {
        id: 'categories',
        title: 'Categories',
        icon: FolderTree,
        url: '/admin/categories/',
        role: [Roles.ADMIN],
        isActive: false,
      },
      {
        id: 'master-attributes',
        title: 'Master Attributes',
        icon: List,
        url: '/admin/master-attributes/',
        role: [Roles.ADMIN],
        isActive: false,
      },

      {
        id: 'suppliers',
        title: 'Suppliers',
        icon: Truck,
        url: '/admin/suppliers/',
        role: [Roles.ADMIN],
        isActive: false,
      },
    ],
  },
  {
    id: 'products',
    title: 'Products',
    icon: Package,
    group: 'Catalog',
    url: '/admin/products/',
    role: [Roles.ADMIN],
    isActive: false,
  },
  {
    id: 'master',
    title: 'Master',
    icon: UserCircle,
    url: '',
    group: '',
    role: [Roles.ADMIN, Roles.SUPER_ADMIN],
    isActive: true,
    submenu: [
      {
        id: 'product-variants',
        title: 'Variants',
        icon: Layers,
        url: '/admin/products/variants/',
        role: [Roles.ADMIN],
        isActive: false,
      },
      {
        id: 'pricehistories',
        title: 'Price History',
        icon: TrendingUp,
        url: '/admin/price-histories/',
        role: [Roles.ADMIN],
        isActive: false,
      },
      {
        id: 'master-entries',
        title: 'Option Values',
        icon: ListChecks,
        url: '/admin/master-entries/',
        role: [Roles.ADMIN],
        isActive: false,
      },
      {
        id: 'taxes',
        title: 'Taxes',
        icon: Percent,
        url: '/admin/taxes/',
        role: [Roles.ADMIN],
        isActive: false,
      },
      {
        id: 'contact-messages',
        title: 'Contact Messages',
        icon: Inbox,
        url: '/admin/contact-messages/',
        role: [Roles.ADMIN],
        isActive: false,
      },
      {
        id: 'subscribers',
        title: 'Subscribers',
        icon: MailPlus,
        url: '/admin/subscribers/',
        role: [Roles.ADMIN],
        isActive: false,
      },
      {
        id: 'media',
        title: 'Media',
        icon: Images,
        url: '/admin/media/',
        role: [Roles.SUPER_ADMIN, Roles.ADMIN],
        isActive: false,
      },
      {
        id: 'users',
        title: 'Users',
        icon: Users,
        url: '/admin/users/',
        role: [Roles.SUPER_ADMIN, Roles.ADMIN],
        isActive: false,
      },
    ],
  },
  {
    id: 'orders',
    title: 'Invoice',
    icon: ShoppingBag,
    url: '/admin/orders/',
    group: 'Sales',
    role: [Roles.ADMIN, Roles.STAFF],
    isActive: false,
  },
  {
    id: 'estimates',
    title: 'Estimates',
    icon: FileText,
    url: '/admin/estimates/',
    group: 'Sales',
    role: [Roles.ADMIN, Roles.STAFF],
    isActive: false,
  },
  {
    id: 'pos',
    title: 'POS',
    icon: ScanBarcode,
    url: '/admin/pos/',
    group: 'Sales',
    role: [Roles.ADMIN],
    isActive: false,
  },
  {
    id: 'returns',
    title: 'Returns',
    icon: Undo2,
    url: '/admin/returns/',
    group: 'Sales',
    role: [Roles.ADMIN, Roles.STAFF],
    isActive: false,
  },
  {
    id: 'ledger-accounts',
    title: 'Chart of Accounts',
    icon: BookOpen,
    url: '/admin/ledger-accounts/',
    group: 'Accounting',
    role: [Roles.ADMIN],
    isActive: false,
  },
  {
    id: 'day-book',
    title: 'Day Book',
    icon: BookText,
    url: '/admin/day-book/',
    group: 'Accounting',
    role: [Roles.ADMIN],
    isActive: false,
  },
  {
    id: 'ledger-book',
    title: 'Ledger Book',
    icon: Library,
    url: '/admin/ledger-book/',
    group: 'Accounting',
    role: [Roles.ADMIN],
    isActive: false,
  },
  {
    id: 'profit-loss',
    title: 'Profit & Loss',
    icon: TrendingUp,
    url: '/admin/ledger-book/?view=pnl',
    group: 'Accounting',
    role: [Roles.ADMIN],
    isActive: false,
  },
  {
    id: 'payments',
    title: 'Payments',
    icon: Wallet,
    url: '/admin/payments/',
    group: 'Accounting',
    role: [Roles.ADMIN],
    isActive: false,
  },
  {
    id: 'expenses',
    title: 'Expenses',
    icon: Receipt,
    url: '/admin/expenses/',
    group: 'Accounting',
    role: [Roles.ADMIN],
    isActive: false,
  },
  {
    id: 'stock',
    title: 'Stock',
    icon: Boxes,
    url: '',
    group: 'Inventory',
    role: [Roles.ADMIN],
    isActive: true,
    submenu: [
      {
        id: 'add-stock',
        title: 'Add Stock',
        icon: PackagePlus,
        url: '/admin/stock-purchase/',
        role: [Roles.ADMIN],
        isActive: false,
      },
      {
        id: 'purchases-history',
        title: 'Purchase History',
        icon: History,
        url: '/admin/stock-purchase/history',
        role: [Roles.ADMIN],
        isActive: false,
      },
    ],
  },
  {
    id: 'notifications',
    title: 'Notifications',
    icon: Bell,
    url: '/admin/notifications/',
    group: 'Overview',
    role: [Roles.ADMIN],
    isActive: false,
  },
  {
    id: 'stores',
    title: 'Stores',
    icon: Store,
    url: '/superadmin/stores/',
    group: 'Administration',
    role: [Roles.SUPER_ADMIN],
    isActive: false,
  },
  {
    id: 'all-users',
    title: 'All Users',
    icon: UserCog,
    url: '/superadmin/users/',
    group: 'Administration',
    role: [Roles.SUPER_ADMIN],
    isActive: false,
  },
];
