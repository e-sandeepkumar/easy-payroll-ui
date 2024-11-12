import React, { useState } from "react";
import {
  FaTachometerAlt,
  FaChartLine,
  FaMoneyBillWave,
  FaUsers,
  FaDollarSign,
  FaClock,
  FaCalculator,
  FaChevronRight,
  FaChevronDown,
  FaCogs,
  FaShoppingCart,
  FaUniversity,
  FaFileInvoice,
  FaCog,
  FaTimes,
} from "react-icons/fa";

const Sidebar = ({ menuData, onSubMenuClick, userName, logoUrl }) => {
  const [expandedMenu, setExpandedMenu] = useState(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const toggleMenu = (menuKey) => {
    setExpandedMenu(expandedMenu === menuKey ? null : menuKey);
  };

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  const menuIcons = {
    Dashboards: <FaTachometerAlt />,
    Sales: <FaChartLine />,
    Expenses: <FaMoneyBillWave />,
    "Customers & Leads": <FaUsers />,
    Payroll: <FaDollarSign />,
    Time: <FaClock />,
    Budgets: <FaCalculator />,
  };

  const dynamicMenus = [
    { name: "App", icon: <FaCogs /> },
    { name: "Team Members", icon: <FaUsers /> },
    { name: "Items and Services", icon: <FaShoppingCart /> },
    { name: "Bank Connections", icon: <FaUniversity /> },
    { name: "Settings", icon: <FaCog /> },
  ];

  const renderMenuItems = (menuData) => {
    return Object.keys(menuData).map((key) => (
      <li key={key} className="mt-4">
        <div
          className="font-semibold text-lg text-gray-300 px-4 cursor-pointer flex justify-between items-center"
          onClick={() => toggleMenu(key)}
        >
          <div className="flex items-center text-smaller-Size">
            <span className="mr-2">{menuIcons[key]}</span>
            {key}
          </div>
          <span>
            {expandedMenu === key ? (
              <FaChevronDown className="text-gray-500" />
            ) : (
              <FaChevronRight className="text-gray-500" />
            )}
          </span>
        </div>
        {expandedMenu === key && (
          <ul>
            {menuData[key].map((item, index) => (
              <li
                key={index}
                className="hover:bg-gray-700 px-4 py-2 cursor-pointer text-small-Size"
                onClick={() => onSubMenuClick(item)}
              >
                {item}
              </li>
            ))}
          </ul>
        )}
      </li>
    ));
  };

  const renderDynamicMenus = () => {
    return dynamicMenus.map((menu, index) => (
      <li
        key={index}
        className="hover:bg-gray-700 px-4 py-2 cursor-pointer flex items-center text-smaller-Size"
        onClick={() => onSubMenuClick(menu.name)}
      >
        <span className="mr-2">{menu.icon}</span>
        {menu.name}
      </li>
    ));
  };

  return (
    // <div className="{`fixed lg:relative ${isOpen ? 'w-64' : 'w-0 lg:w-64'} w-64 bg-custom-blue text-white h-full flex flex-col justify-between overflow-auto">

    <div
      className={`fixed lg:relative h--full inset-0 bg-custom-blue bg-opacity-50  md:w-64 transform transition-all duration-300 ease-in-out z-50 ${
        isSidebarOpen
          ? "translate-x-0 opacity-100 w-64'"
          : "-translate-x-full opacity-0 w-0 lg:w-64"
      }`}
    >
      <div className="bg-custom-blue text-white w-full-4">
        <button
          onClick={() => toggleSidebar()}
          className="md:hidden p-2 absolute top-4 right-4 text-white"
        >
          <FaTimes />
        </button>

        <div className="space-y-4">
          <div className="p-4 border-b border-gray-600">
            <div className="flex items-center justify-start mb-4">
              <img src={logoUrl} alt="" className="w-12 h-12 mr-2" />
              <span className="text-xl font-bold">
                {userName ? userName : "Guest User"}
              </span>
            </div>
          </div>

          <div className="flex-grow border-b border-gray-600">
            <ul>{renderMenuItems(menuData)}</ul>
          </div>

          <div className="p-4 border-t border-gray-600">
            <h3 className="text-gray-400 font-semibold mb-2">
              Settings & Apps
            </h3>
            <ul>{renderDynamicMenus()}</ul>
          </div>

          <div className="p-4 border-b border-gray-600">
            <img src={logoUrl} alt="" className="w-12 h-12 mx-auto" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
