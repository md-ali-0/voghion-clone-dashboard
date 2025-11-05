export const routes = [
  // Dashboard
  { path: "/dashboard", key: "dashboard", action: "READ" },

  // Invoice Tour Package Routes
  {
    path: "/dashboard/invoice-tour",
    key: "invoice_tour_package",
    action: "READ",
  },
  {
    path: "/dashboard/invoice-tour/create",
    key: "invoice_tour_package",
    action: "CREATE",
  },
  {
    path: "/dashboard/invoice-tour/all",
    key: "invoice_tour_package",
    action: "READ",
  },
  {
    path: "/dashboard/invoice-tour/edit",
    key: "invoice_tour_package",
    action: "UPDATE",
  },

  // Invoice Visa Routes
  { path: "/dashboard/invoice-visa", key: "invoice_visa", action: "READ" },
  {
    path: "/dashboard/invoice-visa/create",
    key: "invoice_visa",
    action: "CREATE",
  },
  { path: "/dashboard/invoice-visa/all", key: "invoice_visa", action: "READ" },
  {
    path: "/dashboard/invoice-visa/edit",
    key: "invoice_visa",
    action: "UPDATE",
  },

  // Invoice Air Ticket Routes
  {
    path: "/dashboard/invoice-air-ticket",
    key: "invoice_air_ticket",
    action: "READ",
  },
  {
    path: "/dashboard/invoice-air-ticket/create",
    key: "invoice_air_ticket",
    action: "CREATE",
  },
  {
    path: "/dashboard/invoice-air-ticket/all",
    key: "invoice_air_ticket",
    action: "READ",
  },
  {
    path: "/dashboard/invoice-air-ticket/edit",
    key: "invoice_air_ticket",
    action: "UPDATE",
  },

  // Invoice Hotel Routes
  { path: "/dashboard/invoice-hotel", key: "invoice_hotel", action: "READ" },
  {
    path: "/dashboard/invoice-hotel/create",
    key: "invoice_hotel",
    action: "CREATE",
  },
  {
    path: "/dashboard/invoice-hotel/all",
    key: "invoice_hotel",
    action: "READ",
  },
  {
    path: "/dashboard/invoice-hotel/edit",
    key: "invoice_hotel",
    action: "UPDATE",
  },

  // Refund Routes
  {
    path: "/dashboard/invoice-air-ticket/refund",
    key: "air_ticket_refund",
    action: "READ",
  },
  {
    path: "/dashboard/invoice-air-ticket/refund/create",
    key: "air_ticket_refund",
    action: "CREATE",
  },
  {
    path: "/dashboard/invoice-air-ticket/refund/all",
    key: "air_ticket_refund",
    action: "READ",
  },
  {
    path: "/dashboard/invoice-air-ticket/refund/edit",
    key: "air_ticket_refund",
    action: "UPDATE",
  },

  {
    path: "/dashboard/invoice-tour/refund",
    key: "tour_package_refund",
    action: "READ",
  },
  {
    path: "/dashboard/invoice-tour/refund/create",
    key: "tour_package_refund",
    action: "CREATE",
  },
  {
    path: "/dashboard/invoice-tour/refund/all",
    key: "tour_package_refund",
    action: "READ",
  },
  {
    path: "/dashboard/invoice-tour/refund/edit",
    key: "tour_package_refund",
    action: "UPDATE",
  },

  // Account Routes
  { path: "/dashboard/accounts", key: "account", action: "READ" },
  { path: "/dashboard/accounts/create", key: "account", action: "CREATE" },
  { path: "/dashboard/accounts/edit", key: "account", action: "UPDATE" },

  // Receive Voucher Routes
  {
    path: "/dashboard/receive-voucher",
    key: "receive_voucher",
    action: "READ",
  },
  {
    path: "/dashboard/receive-voucher/create",
    key: "receive_voucher",
    action: "CREATE",
  },
  {
    path: "/dashboard/receive-voucher/all",
    key: "receive_voucher",
    action: "READ",
  },
  {
    path: "/dashboard/receive-voucher/edit",
    key: "receive_voucher",
    action: "UPDATE",
  },

  // Payment Voucher Routes
  {
    path: "/dashboard/payment-voucher",
    key: "payment_voucher",
    action: "READ",
  },
  {
    path: "/dashboard/payment-voucher/create",
    key: "payment_voucher",
    action: "CREATE",
  },
  {
    path: "/dashboard/payment-voucher/all",
    key: "payment_voucher",
    action: "READ",
  },
  {
    path: "/dashboard/payment-voucher/edit",
    key: "payment_voucher",
    action: "UPDATE",
  },

  // Contra Voucher Routes
  { path: "/dashboard/contra-voucher", key: "contra_voucher", action: "READ" },
  {
    path: "/dashboard/contra-voucher/create",
    key: "contra_voucher",
    action: "CREATE",
  },
  {
    path: "/dashboard/contra-voucher/all",
    key: "contra_voucher",
    action: "READ",
  },
  {
    path: "/dashboard/contra-voucher/edit",
    key: "contra_voucher",
    action: "UPDATE",
  },

  // Journal Voucher Routes
  {
    path: "/dashboard/journal-voucher",
    key: "journal_voucher",
    action: "READ",
  },
  {
    path: "/dashboard/journal-voucher/create",
    key: "journal_voucher",
    action: "CREATE",
  },
  {
    path: "/dashboard/journal-voucher/all",
    key: "journal_voucher",
    action: "READ",
  },
  {
    path: "/dashboard/journal-voucher/edit",
    key: "journal_voucher",
    action: "UPDATE",
  },

  // Adjustment Voucher Routes
  {
    path: "/dashboard/adjustment-voucher",
    key: "adjustment_voucher",
    action: "READ",
  },
  {
    path: "/dashboard/adjustment-voucher/create",
    key: "adjustment_voucher",
    action: "CREATE",
  },
  {
    path: "/dashboard/adjustment-voucher/all",
    key: "adjustment_voucher",
    action: "READ",
  },
  {
    path: "/dashboard/adjustment-voucher/edit",
    key: "adjustment_voucher",
    action: "UPDATE",
  },

  // Cheque Management Routes
  { path: "/dashboard/cheques", key: "cheque_management", action: "READ" },
  {
    path: "/dashboard/cheques/edit",
    key: "cheque_management",
    action: "UPDATE",
  },

  // Client Routes
  { path: "/dashboard/clients", key: "clients", action: "READ" },
  { path: "/dashboard/clients/create", key: "clients", action: "CREATE" },
  { path: "/dashboard/clients/edit", key: "clients", action: "UPDATE" },

  // Vendor Routes
  { path: "/dashboard/vendor", key: "vendors", action: "READ" },
  { path: "/dashboard/vendor/create", key: "vendors", action: "CREATE" },
  { path: "/dashboard/vendor/edit", key: "vendors", action: "UPDATE" },

  // Agent Routes
  { path: "/dashboard/agents", key: "agents", action: "READ" },
  { path: "/dashboard/agents/create", key: "agents", action: "CREATE" },
  { path: "/dashboard/agents/edit", key: "agents", action: "UPDATE" },

  // Reports - System Logs
  {
    path: "/dashboard/reports/system-logs/audit-trails",
    key: "audit_trails",
    action: "READ",
  },

  // Reports - Ledgers
  {
    path: "/dashboard/reports/legers/account-leger",
    key: "account_ledger",
    action: "READ",
  },
  {
    path: "/dashboard/reports/legers/client-leger",
    key: "client_ledger",
    action: "READ",
  },
  {
    path: "/dashboard/reports/legers/vendor-leger",
    key: "vendor_ledger",
    action: "READ",
  },
  {
    path: "/dashboard/reports/legers/agent-leger",
    key: "agent_ledger",
    action: "READ",
  },

  // Reports - Sales Report
  {
    path: "/dashboard/reports/sales-report/sales-report",
    key: "sales_reports",
    action: "READ",
  },
  {
    path: "/dashboard/reports/sales-report/invoice-tour-report",
    key: "invoice_tour_report",
    action: "READ",
  },
  {
    path: "/dashboard/reports/sales-report/invoice-visa-report",
    key: "invoice_visa_report",
    action: "READ",
  },
  {
    path: "/dashboard/reports/sales-report/air-ticket-report",
    key: "invoice_air_ticket_report",
    action: "READ",
  },
  {
    path: "/dashboard/reports/sales-report/invoice-hotel-report",
    key: "invoice_hotel_report",
    action: "READ",
  },
  {
    path: "/dashboard/reports/sales-report/visa-reports",
    key: "visa_item_report",
    action: "READ",
  },
  {
    path: "/dashboard/reports/sales-report/air-ticket-item-report",
    key: "air_ticket_item_report",
    action: "READ",
  },
  {
    path: "/dashboard/reports/sales-report/hotel-item-report",
    key: "hotel_item_report",
    action: "READ",
  },
  {
    path: "/dashboard/reports/sales-report/transport-item-report",
    key: "transport_item_report",
    action: "READ",
  },
  {
    path: "/dashboard/reports/sales-report/food-item-report",
    key: "food_item_report",
    action: "READ",
  },

  // Reports - Account Report
  {
    path: "/dashboard/reports/account/account-report",
    key: "account_report",
    action: "READ",
  },
  {
    path: "/dashboard/reports/account/account-statement",
    key: "account_statement",
    action: "READ",
  },

  // Reports - Other Reports
  {
    path: "/dashboard/reports/client-due-advanced-report",
    key: "client_wise_due_advance",
    action: "READ",
  },
  {
    path: "/dashboard/reports/vendor-due-advanced-report",
    key: "vendor_wise_due_advance",
    action: "READ",
  },
  {
    path: "/dashboard/reports/receive-voucher-report",
    key: "receive_voucher_report",
    action: "READ",
  },
  {
    path: "/dashboard/reports/payment-voucher-report",
    key: "payment_voucher_report",
    action: "READ",
  },
  {
    path: "/dashboard/reports/expense-report",
    key: "expense_report",
    action: "READ",
  },
  { path: "/dashboard/reports/day-book", key: "day_book", action: "READ" },
  {
    path: "/dashboard/reports/balance-sheet",
    key: "balance_sheet",
    action: "READ",
  },
  {
    path: "/dashboard/reports/overall-profit-loss",
    key: "overall_profit_loss",
    action: "READ",
  },

  // Configuration - Products
  {
    path: "/dashboard/configuration/products/all-products",
    key: "product",
    action: "READ",
  },
  {
    path: "/dashboard/configuration/products/all-products/create",
    key: "product",
    action: "CREATE",
  },
  {
    path: "/dashboard/configuration/products/all-products/edit",
    key: "product",
    action: "UPDATE",
  },

  {
    path: "/dashboard/configuration/products/inventory",
    key: "inventory",
    action: "READ",
  },
  {
    path: "/dashboard/configuration/products/inventory/create",
    key: "inventory",
    action: "CREATE",
  },
  {
    path: "/dashboard/configuration/products/inventory/edit",
    key: "inventory",
    action: "UPDATE",
  },

  // Configuration - Passport
  {
    path: "/dashboard/configuration/passport",
    key: "passport",
    action: "READ",
  },
  {
    path: "/dashboard/configuration/passport/create",
    key: "passport",
    action: "CREATE",
  },
  {
    path: "/dashboard/configuration/passport/edit",
    key: "passport",
    action: "UPDATE",
  },

  // Configuration - Employee
  {
    path: "/dashboard/configuration/employee",
    key: "employee",
    action: "READ",
  },
  {
    path: "/dashboard/configuration/employee/create",
    key: "employee",
    action: "CREATE",
  },
  {
    path: "/dashboard/configuration/employee/edit",
    key: "employee",
    action: "UPDATE",
  },

  // Configuration - Users
  { path: "/dashboard/configuration/users/all", key: "user", action: "READ" },
  {
    path: "/dashboard/configuration/users/all/create",
    key: "user",
    action: "CREATE",
  },
  {
    path: "/dashboard/configuration/users/all/edit",
    key: "user",
    action: "UPDATE",
  },

  {
    path: "/dashboard/configuration/users/roles",
    key: "role_permission",
    action: "READ",
  },
  {
    path: "/dashboard/configuration/users/roles/create",
    key: "role_permission",
    action: "CREATE",
  },
  {
    path: "/dashboard/configuration/users/roles/edit",
    key: "role_permission",
    action: "UPDATE",
  },

  // Configuration - Tour Groups
  {
    path: "/dashboard/configuration/tour-group",
    key: "tour_groups",
    action: "READ",
  },
  {
    path: "/dashboard/configuration/tour-group/create",
    key: "tour_groups",
    action: "CREATE",
  },
  {
    path: "/dashboard/configuration/tour-group/edit",
    key: "tour_groups",
    action: "UPDATE",
  },

  // Configuration - Expense Head
  {
    path: "/dashboard/configuration/expense-head",
    key: "expense_head",
    action: "READ",
  },
  {
    path: "/dashboard/configuration/expense-head/create",
    key: "expense_head",
    action: "CREATE",
  },
  {
    path: "/dashboard/configuration/expense-head/edit",
    key: "expense_head",
    action: "UPDATE",
  },

  // Configuration - Company
  {
    path: "/dashboard/configuration/company/info",
    key: "company_info",
    action: "READ",
  },
  {
    path: "/dashboard/configuration/company/info/edit",
    key: "company_info",
    action: "UPDATE",
  },

  {
    path: "/dashboard/configuration/company/config",
    key: "company_config",
    action: "READ",
  },
  {
    path: "/dashboard/configuration/company/config/edit",
    key: "company_config",
    action: "UPDATE",
  },

  // Configuration - Database Backup
  {
    path: "/dashboard/configuration/download-db",
    key: "database_backup",
    action: "READ",
  },
];
