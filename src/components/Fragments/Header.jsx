import React from "react";
import { FiMenu, FiBell, FiSearch, FiSettings } from "react-icons/fi";
import { HiOutlineDotsVertical } from "react-icons/hi";
import { IoIosHelpCircleOutline } from "react-icons/io";
import { MdOutlineContactSupport } from "react-icons/md";

const Header = ({ toggleSidebar }) => {
  return (
    <header className="flex items-center justify-between bg-white shadow px-6 py-4">
      {/* Left Section */}
      <div className="flex items-center space-x-4">
        {/* Menu Icon */}
        <FiMenu
          className="text-gray-600 text-2xl cursor-pointer"
          onClick={toggleSidebar}
        />

        {/* Logo */}
        <div className="flex items-center space-x-2">
          <div className="w-10 h-10 border border-gray-400 flex items-center justify-center">
            <span className="text-gray-400">LOGO</span>
          </div>
          {/* Company Name */}
          <h1 className="text-xl font-medium text-gray-700">
            Craig's Design and Landscaping Services
          </h1>
        </div>
      </div>

      {/* Right Section */}
      <div className="flex items-center space-x-4">
        {/* Business Feed Button */}
        <button className="px-4 py-2 border border-blue-500 text-blue-500 rounded-full hover:bg-blue-100">
          Business Feed
        </button>

        {/* Icons */}
        <MdOutlineContactSupport
          className="text-gray-600 text-xl cursor-pointer"
          title="Contact experts"
        />
        <FiBell className="text-gray-600 text-xl cursor-pointer" title="Notifications" />
        <IoIosHelpCircleOutline
          className="text-gray-600 text-xl cursor-pointer"
          title="Help"
        />
        <FiSearch className="text-gray-600 text-xl cursor-pointer" title="Search" />
        <HiOutlineDotsVertical
          className="text-gray-600 text-xl cursor-pointer"
          title="Menu"
        />
        <FiSettings className="text-gray-600 text-xl cursor-pointer" title="Settings" />

        {/* Profile Image */}
        <div className="w-8 h-8 bg-gray-300 rounded-full"></div>

        {/* Close Icon */}
        <div className="text-blue-500 text-2xl font-bold cursor-pointer">X</div>
      </div>
    </header>
  );
};

export default Header;
