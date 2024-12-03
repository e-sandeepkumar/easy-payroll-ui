import MenuIcons from "./MenuIcons";

const menuItems = [
    { name: "Dashboards", icon: MenuIcons.Dashboards, defaultTab: "home", subItems: [{name: "Home",path: "/?tab=home", title: "Home"}, {name: "Planner", path: "/?tab=planner", title: "Planner"}], path: "/",title: "Dashboard" },
    { name: "Transactions", icon: MenuIcons.Transactions,defaultTab: "bankTranc", subItems: [{name: "Bank transaction", path:"/transactions?tab=bankTranc", title: "Bank transaction"}, {name: "App transaction",  path:"/transactions?tab=appTranc"}, {name: "Receipts", path:"/transactions?tab=receipts"}, {name: "Reconcile", path:"/transactions?tab=reconcile"}, {name: "Rules",path:"/transactions?tab=rules"}, {name: "Chart of accounts",path:"/transactions?tab=chartAcc"}, {name: "Recurring transactions",path:"/transactions?tab=recurTrans"}], path: "/transactions",title: "Transactions" },
    { name: "Sales", icon: MenuIcons.Sales,defaultTab: "saleOverview", subItems: [{name: "Overview",path:"/sales?tab=saleOverview"}, {name: "All Sales",path:"/sales?tab=allSale"}, {name: "Invoices",path:"/sales?tab=invoice"}, {name: "Estimates",path:"/sales?tab=estimate"}, {name: "Sales Orders",path:"/sales?tab=salesOrder"}, {name: "Recurring payments",path:"/sales?tab=recurPayment"}, {name: "Customers",path:"/sales?tab=custom"}, {name: "Product & services",path:"/sales?tab=productService"}],path: "/sales",title: "Sales" },
    { name: "Expenses", icon: MenuIcons.Expenses,defaultTab: "expense", subItems: [{name: "Expenses",path:"/expense?tab=expense"}, {name: "Bills",path:"/expense?tab=bills"}, {name: "Vendors",path:"/expense?tab=vendors"}, {name: "Contractors",path:"/expense?tab=contractors"}, {name: "Mileage",path:"/expense?tab=milleage"}, {name: "1099 filings",path:"/expense?tab=fillings"}],path: "/expense",title: "Expenses" },
    { name: "Customers & leads", icon: MenuIcons.CustomersAndLeads,defaultTab: "custOverview", subItems: [{name: "Overview",path:"/cutomLeads?tab=custOverview"}, {name: "Customers",path:"/cutomLeads?tab=customers"}, {name: "Marketing",path:"/cutomLeads?tab=marketing"}],path: "/cutomLeads",title: "CustomersAndLeads" },
    { name: "Reports", icon: MenuIcons.Reports, defaultTab: "report",subItems: [{name: "Reports",path:"/payroll?tab=report"}], path: "/report",title: "Reports" },
    { name: "Payroll", icon: MenuIcons.Payroll, subItems: [{name: "Employees",path:"/payroll?tab=employee"}, {name: "Contractors",path:"/payroll?tab=contractors"}, {name: "Workers' comp",path:"/payroll?tab=workersComp"}],path: "/payroll",title: "Payrolls" },
    { name: "Time", icon: MenuIcons.Time, subItems: [{name: "Overview",path:"/time?tab=timeOverview"}, {name: "Time entries",path:"/time?tab=timeEntries"}],path: "/time",title: "Time" },
    { name: "Budgets", icon: MenuIcons.Budgets,path: "/budget",title: "Budgets" },
    /* { name: "Taxes", icon: MenuIcons.Taxes, subItems: [{name: "Sales Tax",path:"/taxes?tab=salesTax"}, {name: "Income Tax",path:"/taxes?tab=incomeTax"}, {name: "1099 filings",path:"/taxes?tab=1099Fillings"}],path: "/taxes",title: "Taxes" },
    { name: "My accountant", icon: MenuIcons.MyAccountant,path: "/myAcc",title: "My accountant" },
    { name: "Lending & banking", icon: MenuIcons.LendingAndBanking, subItems: [{name: "Term loan",path:"/lendBank?tab=termLoan"}, {name: "PPP center",path:"/lendBank?tab=pppCenter"}],path: "/lendBank",title: "Lending & banking" },
    { name: "Commerce", icon: MenuIcons.Commerce, subItems: [{name: "Overview",path:"/commerce?tab=commerceOverview"}, {name: "Orders",path:"/commerce?tab=orders"}, {name: "Shipping",path:"/commerce?tab=shipping"}, {name: "Payouts",path:"/commerce?tab=payouts"}],path: "/commerce",title: "Commerce" },
    { name: "Apps", icon: MenuIcons.Apps, subItems: [{name: "Overview",path:"/app?tab=appOverview"}, {name: "Find apps",path:"/app?tab=findApp"}],path: "/app",title: "Apps" }, */
  ];


  export default menuItems;