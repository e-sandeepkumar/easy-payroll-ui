import React, { useState } from "react";
import { FaChevronRight } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import menuItems from "./menuItems";

const Sidebar = () => {

  const navigate = useNavigate();
  const [hoveredMenu, setHoveredMenu] = useState(null);

  const handleMouseEnter = (idx) => {
    setHoveredMenu(idx);
  };

  const handleMouseLeave = () => {
    setHoveredMenu(null);
  };

  const handleMenuClick = (path, title, defaultTab) => {
      navigate(`${path}?tab=${defaultTab}`, { state: { title } });
    };

    const handleSubMenuClick = (path, title, event) => {
        event.stopPropagation();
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
              onClick={() => handleMenuClick(item.path, item.title,  item.defaultTab)} // Navigate on click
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
                      onClick={(e) => handleSubMenuClick(subItem.path,subItem.title, e)}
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
