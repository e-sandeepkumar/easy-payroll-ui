import React, { useState } from "react";
import { FaChevronRight } from "react-icons/fa";
import MenuIcons from "./MenuIcons";
import { useNavigate } from "react-router-dom";

const Sidebar = () => {
  const menuItems = [
    { name: "Dashboards", icon: MenuIcons.Dashboards, subItems: [{name: "Home",path: "/?tab=home"}, {name: "Planner", path: "/?tab=planner"}], path: "/",title: "Dashboard" },
    { name: "Transactions", icon: MenuIcons.Transactions, subItems: [{name: "Bank transaction", path:"/transactions?tab=bankTranc"}, {name: "App transaction",path:"/transactions?tab=appTranc"}, {name: "Receipts",path:"/transactions?tab=receipts"}, {name: "Reconcile",path:"/transactions?tab=reconcile"}, {name: "Rules",path:"/transactions?tab=rules"}, {name: "Chart of accounts",path:"/transactions?tab=chartAcc"}, {name: "Recurring transactions",path:"/transactions?tab=recurTrans"}], path: "/transactions",title: "Transactions" },
    { name: "Sales", icon: MenuIcons.Sales, subItems: [{name: "Overview",path:"/sales?tab=saleOverview"}, {name: "All Sales",path:"/sales?tab=allSale"}, {name: "Invoices",path:"/sales?tab=invoice"}, {name: "Estimates",path:"/sales?tab=estimate"}, {name: "Sales Orders",path:"/sales?tab=salesOrder"}, {name: "Recurring payments",path:"/sales?tab=recurPayment"}, {name: "Customers",path:"/sales?tab=custom"}, {name: "Product & services",path:"/sales?tab=productService"}],path: "/sales",title: "Sales" },
    { name: "Expenses", icon: MenuIcons.Expenses, subItems: [{name: "Expenses",path:"/expense?tab=expense"}, {name: "Bills",path:"/expense?tab=bills"}, {name: "Vendors",path:"/expense?tab=vendors"}, {name: "Contractors",path:"/expense?tab=contractors"}, {name: "Mileage",path:"/expense?tab=milleage"}, {name: "1099 filings",path:"/expense?tab=fillings"}],path: "/expense",title: "Expenses" },
    { name: "Customers & leads", icon: MenuIcons.CustomersAndLeads, subItems: [{name: "Overview",path:"/cutomLeads?tab=custOverview"}, {name: "Customers",path:"/cutomLeads?tab=customers"}, {name: "Marketing",path:"/cutomLeads?tab=marketing"}],path: "/cutomLeads",title: "CustomersAndLeads" },
    { name: "Reports", icon: MenuIcons.Reports,path: "/report",title: "Reports" },
    { name: "Payroll", icon: MenuIcons.Payroll, subItems: [{name: "Employees",path:"/payroll?tab=employee"}, {name: "Contractors",path:"/payroll?tab=contractors"}, {name: "Workers' comp",path:"/payroll?tab=workersComp"}],path: "/payroll",title: "Payrolls" },
    { name: "Time", icon: MenuIcons.Time, subItems: [{name: "Overview",path:"/time?tab=timeOverview"}, {name: "Time entries",path:"/time?tab=timeEntries"}],path: "/time",title: "Time" },
    { name: "Budgets", icon: MenuIcons.Budgets,path: "/budget",title: "Budgets" },
    /* { name: "Taxes", icon: MenuIcons.Taxes, subItems: [{name: "Sales Tax",path:"/taxes?tab=salesTax"}, {name: "Income Tax",path:"/taxes?tab=incomeTax"}, {name: "1099 filings",path:"/taxes?tab=1099Fillings"}],path: "/taxes",title: "Taxes" },
    { name: "My accountant", icon: MenuIcons.MyAccountant,path: "/myAcc",title: "My accountant" },
    { name: "Lending & banking", icon: MenuIcons.LendingAndBanking, subItems: [{name: "Term loan",path:"/lendBank?tab=termLoan"}, {name: "PPP center",path:"/lendBank?tab=pppCenter"}],path: "/lendBank",title: "Lending & banking" },
    { name: "Commerce", icon: MenuIcons.Commerce, subItems: [{name: "Overview",path:"/commerce?tab=commerceOverview"}, {name: "Orders",path:"/commerce?tab=orders"}, {name: "Shipping",path:"/commerce?tab=shipping"}, {name: "Payouts",path:"/commerce?tab=payouts"}],path: "/commerce",title: "Commerce" },
    { name: "Apps", icon: MenuIcons.Apps, subItems: [{name: "Overview",path:"/app?tab=appOverview"}, {name: "Find apps",path:"/app?tab=findApp"}],path: "/app",title: "Apps" }, */
  ];

  const navigate = useNavigate();
  const [hoveredMenu, setHoveredMenu] = useState(null);

  const handleMouseEnter = (idx) => {
    setHoveredMenu(idx);
  };

  const handleMouseLeave = () => {
    setHoveredMenu(null);
  };

  const handleMenuClick = (path, title) => {
      navigate(path, { state: { title } }); // Pass title to the target page
    };

    const handleSubMenuClick = (path, title) => {
      navigate(path, { state: { title } }); // Pass title to the target page with tab query
    };

  return (
    <aside className="w-64 h-screen bg-gray-800 text-white flex flex-col">
      {/* Scrollable Main Menu */}
      <div className="flex-1 p-4">
        <div className="font-bold text-lg mb-6 text-left">MENU</div>
        <ul>
          {menuItems.map((item, idx) => (
            <li
              key={idx}
              className="relative py-2 px-4 hover:bg-gray-700 rounded cursor-pointer flex items-center text-left"
              onMouseEnter={() => handleMouseEnter(idx)}
              onMouseLeave={handleMouseLeave}
              onClick={() => handleMenuClick(item.path, item.title)} // Navigate on click
            >

              {/* Icon */}
              <div className="mr-4 text-lg">{item.icon}</div>

              {/* Menu Name */}
              <span className="flex-1">{item.name}</span>

              {/* Chevron */}
              {item.subItems && <FaChevronRight />}


              {/* Submenu */}
              {hoveredMenu === idx && item.subItems && (
                <ul
                  className="absolute top-0 left-full bg-gray-700 shadow-lg rounded p-2 z-50 w-48 text-left"
                  onMouseEnter={() => handleMouseEnter(idx)}
                  onMouseLeave={handleMouseLeave}
                >
                  {item.subItems.map((subItem, subIdx) => (
                    <li
                      key={subIdx}
                      className="py-2 px-2 hover:bg-gray-600 rounded text-left"
                      onClick={() => handleSubMenuClick(subItem.path,subItem.title)}
                    >
                      {subItem.name}
                    </li>
                  ))}
                </ul>
              )}

            </li>
          ))}
        </ul>
      </div>

      {/* Footer (Non-Scrollable) */}
      <div className="p-4 bg-gray-900 text-left">
        <button className="w-full py-2 px-4 bg-gray-700 hover:bg-gray-600 rounded text-left">
          Menu Settings
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
