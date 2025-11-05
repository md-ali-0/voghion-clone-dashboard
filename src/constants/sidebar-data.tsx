import {
  BankOutlined,
  BarChartOutlined,
  DashboardOutlined,
  DatabaseOutlined,
  DollarOutlined,
  GiftOutlined,
  SettingOutlined,
  ShopOutlined,
  ShoppingCartOutlined,
  TruckOutlined,
  UserOutlined,
  UsergroupAddOutlined,
} from "@ant-design/icons";
import Link from "next/link";
import { GiPassport } from "react-icons/gi";
import { MdOutlineProductionQuantityLimits } from "react-icons/md";

export interface MenuItem {
  key: string;
  icon?: React.ReactNode;
  label: React.ReactNode;
  children?: MenuItem[];
  accessFor?: string[]; // 👈 Role-based access control
}

export const menuItems: MenuItem[] = [
  // ================================
  // DASHBOARD
  // ================================
  {
    key: "/dashboard",
    icon: <DashboardOutlined />,
    label: <Link href="/dashboard">Dashboard</Link>,
    accessFor: ["ADMIN", "VENDOR", "CUSTOMER"],
  },

  // ================================
  // PRODUCTS
  // ================================
  {
    key: "products",
    icon: <MdOutlineProductionQuantityLimits />,
    label: "Products",
    accessFor: ["ADMIN", "VENDOR"],
    children: [
      {
        key: "/dashboard/products/all",
        label: <Link href="/dashboard/products/all">All Products</Link>,
        accessFor: ["ADMIN", "VENDOR"],
      },
      {
        key: "/dashboard/products/add",
        label: <Link href="/dashboard/products/add">Add New Product</Link>,
        accessFor: ["ADMIN", "VENDOR"],
      },
      {
        key: "/dashboard/products/categories",
        label: <Link href="/dashboard/products/categories">Categories</Link>,
        accessFor: ["ADMIN", "VENDOR"],
      },
      {
        key: "/dashboard/products/brands",
        label: <Link href="/dashboard/products/brands">Brands</Link>,
        accessFor: ["ADMIN", "VENDOR"],
      },
      {
        key: "/dashboard/products/inventory",
        label: <Link href="/dashboard/products/inventory">Inventory</Link>,
        accessFor: ["ADMIN", "VENDOR"],
      },
      {
        key: "/dashboard/products/reviews",
        label: <Link href="/dashboard/products/reviews">Reviews</Link>,
        accessFor: ["ADMIN", "VENDOR"],
      },
    ],
  },

  // ================================
  // ORDERS
  // ================================
  {
    key: "orders",
    icon: <ShoppingCartOutlined />,
    label: "Orders",
    accessFor: ["ADMIN", "VENDOR"],
    children: [
      {
        key: "/dashboard/orders/all",
        label: <Link href="/dashboard/orders/all">All Orders</Link>,
        accessFor: ["ADMIN", "VENDOR"],
      },
      {
        key: "/dashboard/orders/pending",
        label: <Link href="/dashboard/orders/pending">Pending Orders</Link>,
        accessFor: ["ADMIN", "VENDOR"],
      },
      {
        key: "/dashboard/orders/completed",
        label: <Link href="/dashboard/orders/completed">Completed Orders</Link>,
        accessFor: ["ADMIN", "VENDOR"],
      },
      {
        key: "/dashboard/orders/returns",
        label: <Link href="/dashboard/orders/returns">Return Requests</Link>,
        accessFor: ["ADMIN"],
      },
      {
        key: "/dashboard/orders/shipping",
        label: <Link href="/dashboard/orders/shipping">Shipping Status</Link>,
        accessFor: ["ADMIN", "VENDOR"],
      },
    ],
  },

  // ================================
  // VENDORS
  // ================================
  {
    key: "vendors",
    icon: <ShopOutlined />,
    label: "Vendors",
    accessFor: ["ADMIN"],
    children: [
      {
        key: "/dashboard/vendors/all",
        label: <Link href="/dashboard/vendors/all">All Vendors</Link>,
        accessFor: ["ADMIN"],
      },
      {
        key: "/dashboard/vendors/requests",
        label: <Link href="/dashboard/vendors/requests">Approval Requests</Link>,
        accessFor: ["ADMIN"],
      },
      {
        key: "/dashboard/vendors/payments",
        label: <Link href="/dashboard/vendors/payments">Vendor Payments</Link>,
        accessFor: ["ADMIN"],
      },
      {
        key: "/dashboard/vendors/reports",
        label: <Link href="/dashboard/vendors/reports">Vendor Reports</Link>,
        accessFor: ["ADMIN"],
      },
    ],
  },

  // ================================
  // CUSTOMERS
  // ================================
  {
    key: "customers",
    icon: <UsergroupAddOutlined />,
    label: "Customers",
    accessFor: ["ADMIN"],
    children: [
      {
        key: "/dashboard/customers/all",
        label: <Link href="/dashboard/customers/all">All Customers</Link>,
        accessFor: ["ADMIN"],
      },
      {
        key: "/dashboard/customers/reviews",
        label: <Link href="/dashboard/customers/reviews">Customer Reviews</Link>,
        accessFor: ["ADMIN"],
      },
      {
        key: "/dashboard/customers/wishlist",
        label: <Link href="/dashboard/customers/wishlist">Wishlists</Link>,
        accessFor: ["ADMIN"],
      },
    ],
  },

  // ================================
  // PAYMENTS
  // ================================
  {
    key: "payments",
    icon: <DollarOutlined />,
    label: "Payments",
    accessFor: ["ADMIN", "VENDOR"],
    children: [
      {
        key: "/dashboard/payments/all",
        label: <Link href="/dashboard/payments/all">All Transactions</Link>,
        accessFor: ["ADMIN", "VENDOR"],
      },
      {
        key: "/dashboard/payments/refunds",
        label: <Link href="/dashboard/payments/refunds">Refund Requests</Link>,
        accessFor: ["ADMIN"],
      },
      {
        key: "/dashboard/payments/payouts",
        label: <Link href="/dashboard/payments/payouts">Vendor Payouts</Link>,
        accessFor: ["ADMIN"],
      },
    ],
  },

  // ================================
  // MARKETING
  // ================================
  {
    key: "marketing",
    icon: <GiftOutlined />,
    label: "Marketing",
    accessFor: ["ADMIN", "VENDOR"],
    children: [
      {
        key: "/dashboard/marketing/coupons",
        label: <Link href="/dashboard/marketing/coupons">Coupons</Link>,
        accessFor: ["ADMIN", "VENDOR"],
      },
      {
        key: "/dashboard/marketing/campaigns",
        label: <Link href="/dashboard/marketing/campaigns">Campaigns</Link>,
        accessFor: ["ADMIN", "VENDOR"],
      },
      {
        key: "/dashboard/marketing/banners",
        label: <Link href="/dashboard/marketing/banners">Banners</Link>,
        accessFor: ["ADMIN", "VENDOR"],
      },
    ],
  },

  // ================================
  // REPORTS
  // ================================
  {
    key: "reports",
    icon: <BarChartOutlined />,
    label: "Reports",
    accessFor: ["ADMIN"],
    children: [
      {
        key: "/dashboard/reports/sales",
        label: <Link href="/dashboard/reports/sales">Sales Report</Link>,
        accessFor: ["ADMIN"],
      },
      {
        key: "/dashboard/reports/vendors",
        label: <Link href="/dashboard/reports/vendors">Vendor Report</Link>,
        accessFor: ["ADMIN"],
      },
      {
        key: "/dashboard/reports/customers",
        label: <Link href="/dashboard/reports/customers">Customer Report</Link>,
        accessFor: ["ADMIN"],
      },
      {
        key: "/dashboard/reports/traffic",
        label: <Link href="/dashboard/reports/traffic">Site Traffic</Link>,
        accessFor: ["ADMIN"],
      },
    ],
  },

  // ================================
  // LOGISTICS
  // ================================
  {
    key: "logistics",
    icon: <TruckOutlined />,
    label: "Logistics",
    accessFor: ["ADMIN"],
    children: [
      {
        key: "/dashboard/logistics/partners",
        label: <Link href="/dashboard/logistics/partners">Delivery Partners</Link>,
        accessFor: ["ADMIN"],
      },
      {
        key: "/dashboard/logistics/shipping-rates",
        label: <Link href="/dashboard/logistics/shipping-rates">Shipping Rates</Link>,
        accessFor: ["ADMIN"],
      },
    ],
  },

  // ================================
  // CONFIGURATION
  // ================================
  {
    key: "configuration",
    icon: <SettingOutlined />,
    label: "Configuration",
    accessFor: ["ADMIN"],
    children: [
      {
        key: "/dashboard/configuration/company-info",
        icon: <BankOutlined />,
        label: <Link href="/dashboard/configuration/company-info">Company Info</Link>,
        accessFor: ["ADMIN"],
      },
      {
        key: "/dashboard/configuration/users",
        icon: <UserOutlined />,
        label: <Link href="/dashboard/configuration/users">Users & Roles</Link>,
        accessFor: ["ADMIN"],
      },
      {
        key: "/dashboard/configuration/passport",
        icon: <GiPassport />,
        label: <Link href="/dashboard/configuration/passport">Passport</Link>,
        accessFor: ["ADMIN"],
      },
      {
        key: "/dashboard/configuration/download-db",
        icon: <DatabaseOutlined />,
        label: <Link href="/dashboard/configuration/download-db">Database Backup</Link>,
        accessFor: ["ADMIN"],
      },
    ],
  },
];
