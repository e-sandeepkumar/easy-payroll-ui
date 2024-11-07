import React, { useState } from 'react';
import { FaTachometerAlt, FaChartLine, FaMoneyBillWave, FaUsers, FaDollarSign, FaClock, FaCalculator,
    FaChevronRight, FaChevronDown, FaCogs, FaShoppingCart, FaUniversity, FaFileInvoice, FaCog } from 'react-icons/fa'; // Importing icons

const Sidebar1 = ({ menuData, onSubMenuClick, userName, logoUrl }) => {
  // State to track which main menu item is expanded
  const [expandedMenu, setExpandedMenu] = useState(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  // Toggle submenu visibility
  const toggleMenu = (menuKey) => {
    setExpandedMenu(expandedMenu === menuKey ? null : menuKey);
  };

  const [isOpen, setIsOpen] = useState(true);
  const toggleSidebar = () => setIsOpen(!isOpen);

  // Mapping main menu items to their respective icons
  const menuIcons = {
    "Dashboards": <FaTachometerAlt />,
    "Sales": <FaChartLine />,
    "Expenses": <FaMoneyBillWave />,
    "Customers & Leads": <FaUsers />,
    "Payroll": <FaDollarSign />,
    "Time": <FaClock />,
    "Budgets": <FaCalculator />
  };

//Mapping dynamic menu list to their respective icons
  const dynamicMenus = [
    { name: 'App', icon: <FaCogs /> },
    { name: 'Team Members', icon: <FaUsers /> },
    { name: 'Items and Services', icon: <FaShoppingCart /> },
    { name: 'Bank Connections', icon: <FaUniversity /> },
    { name: 'Settings', icon: <FaCog /> }
  ];

  return (
    <div>
        <button
        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        className="md:hidden p-4 text-white bg-blue-600"
      >
       tetst <i className="fas fa-bars"></i>
      </button>
    
      <div className={`fixed inset-0 bg-gray-800 bg-opacity-50 md:bg-opacity-0 md:block md:w-64 lg:w-72 xl:w-80 transform transition-transform ease-in-out ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="bg-gray-900 text-white w-full h-full p-4">
          {/* Close button for mobile */}
          <button
            onClick={() => setIsSidebarOpen(false)}
            className="md:hidden p-2 absolute top-4 right-4 text-white"
          >
           test <i className="fas fa-times"></i>
          </button>

          <div className="space-y-4">
            {/* Section 1: Company Logo and User Name */}
            <div className="{`p-4 border-b border-gray-600 ${isOpen ? 'block' : 'hidden'}`}">
              <div className="flex items-center justify-start mb-4">
                <img src={logoUrl} alt="" className="w-12 h-12 mr-2" />
                <span className="text-xl font-bold">{userName ? userName : 'Guest User'}</span>
              </div>
            </div>
          {/* Section 2: Main Menus */}
            <div className={`flex-grow border-b border-gray-600 ${isOpen ? 'block' : 'hidden'}`}>
                <ul>
                    {Object.keys(menuData).map((key) => (
                      <li key={key} className="mt-4">
                        {/* Main Menu Item */}
                        <div
                          className="font-semibold text-lg text-gray-300 px-4 cursor-pointer flex justify-between items-center"
                          onClick={() => toggleMenu(key)}
                        >
                          <div className="flex items-center">
                            {/* Icon next to the menu item */}
                            <span className="mr-2">
                              {menuIcons[key]} {/* Icon for each menu item */}
                            </span>
                            {key}
                          </div>
                          {/* Arrow indicator */}
                          <span></span>
                              {expandedMenu === key ? (
                              <FaChevronDown className="text-gray-500" />
                              ) :
                              (
                                  <FaChevronRight className="text-gray-500" />
                                  )}
                        </div>

                        {/* Submenu - displayed only if the parent menu is clicked */}
                        {expandedMenu === key && (
                          <ul>
                            {menuData[key].map((item, index) => (
                              <li
                                key={index}
                                className="hover:bg-gray-700 px-4 py-2 cursor-pointer"
                                onClick={() => onSubMenuClick(item)}
                              >
                                {item}
                              </li>
                            ))}
                          </ul>
                        )}
                      </li>
                    ))}
                </ul>
            </div>
            {/* Section 3: Dynamic Menus (Settings and Apps) */}
              <div className={`p-4 border-t border-gray-600 ${isOpen ? 'block' : 'hidden'}`}>
                <h3 className="text-gray-400 font-semibold mb-2">Settings & Apps</h3>
                <ul>
                  {dynamicMenus.map((menu, index) => (
                    <li
                      key={index}
                      className="hover:bg-gray-700 px-4 py-2 cursor-pointer flex items-center"
                      onClick={() => onSubMenuClick(menu.name)}
                    >
                    <span className="mr-2">{menu.icon}</span> {/* Icon here */}
                      {menu.name}
                    </li>
                  ))}
                </ul>
              </div>
            {/* Section 4: Footer Logo */}
              <div className="p-4 border-b border-gray-600">
                <img src={logoUrl} alt="" className="w-12 h-12 mx-auto" />
              </div>
          </div>
        </div>
      </div>
   </div>
  );
};

export default Sidebar1;
