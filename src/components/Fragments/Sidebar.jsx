import React, { useState } from "react";
import { FaChevronRight } from "react-icons/fa";
import MenuIcons from "./MenuIcons";
import { useNavigate } from "react-router-dom";

const Sidebar = () => {
  const menuItems = [
    { name: "Dashboards", icon: MenuIcons.Dashboards, subItems: ["Home", "Planner"], path: "/",title: "Dashboard" },
    { name: "Transactions", icon: MenuIcons.Transactions, subItems: ["Bank transaction", "App transaction", "Receipts", "Reconcile", "Rules", "Chart of accounts", "Recurring transactions"], path: "/transactions",title: "Transactions" },
    { name: "Sales", icon: MenuIcons.Sales, subItems: ["Overview", "All Sales", "Invoices", "Estimates", "Sales Orders", "Recurring payments", "Customers", "Product & services"],path: "/sales",title: "Sales" },
    { name: "Expenses", icon: MenuIcons.Expenses, subItems: ["Expenses", "Bills", "Vendors", "Contractors", "Mileage", "1099 filings"],path: "/expense",title: "Expenses" },
    { name: "Customers & leads", icon: MenuIcons.CustomersAndLeads, subItems: ["Overview", "Customers", "Marketing"],path: "/cutomLeads",title: "CustomersAndLeads" },
    { name: "Reports", icon: MenuIcons.Reports,path: "/report",title: "Reports" },
    { name: "Payroll", icon: MenuIcons.Payroll, subItems: ["Employees", "Contractors", "Workers' comp"],path: "/payroll",title: "Payrolls" },
    { name: "Time", icon: MenuIcons.Time, subItems: ["Overview", "Time entries"],path: "/time",title: "Time" },
    { name: "Budgets", icon: MenuIcons.Budgets,path: "/budget",title: "Budgets" },
    { name: "Taxes", icon: MenuIcons.Taxes, subItems: ["Sales Tax", "Income Tax", "1099 filings"],path: "/taxes",title: "Taxes" },
    { name: "My accountant", icon: MenuIcons.MyAccountant,path: "/myAcc",title: "My accountant" },
    { name: "Lending & banking", icon: MenuIcons.LendingAndBanking, subItems: ["Term loan", "PPP center"],path: "/lendBank",title: "Lending & banking" },
    { name: "Commerce", icon: MenuIcons.Commerce, subItems: ["Overview", "Orders", "Shipping", "Payouts"],path: "/commerce",title: "Commerce" },
    { name: "Apps", icon: MenuIcons.Apps, subItems: ["Overview", "Find apps"],path: "/app",title: "Apps" },
  ];

  const navigate = useNavigate();
  const [hoveredMenu, setHoveredMenu] = useState(null);

  const handleMouseEnter = (index) => {
    setHoveredMenu(index);
  };

  const handleMouseLeave = () => {
    setHoveredMenu(null);
  };

  const handleMenuClick = (item) => {
      document.title = item.title;
      navigate(item.path); // Navigate to the specified route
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
              onClick={() => handleMenuClick(item)} // Navigate on click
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
                    >
                      {subItem}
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
