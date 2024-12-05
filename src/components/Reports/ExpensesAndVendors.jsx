import React, { useState } from 'react';
import { FaStar } from 'react-icons/fa';
import { FiMoreVertical } from 'react-icons/fi';

const ExpensesAndVendors = ({ items, favorites, onToggleFavorite }) => {
  const [activeDropdown, setActiveDropdown] = useState(null); // Track which item's dropdown is active

  const toggleDropdown = (index) => {
    setActiveDropdown((prev) => (prev === index ? null : index));
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {items.map((item, index) => (
        <div key={index} className="relative flex items-center justify-between border rounded p-2">
          {/* Left-aligned Item Name */}
          <span className="text-sm text-gray-700">{item}</span>

          {/* Star Icon */}
          <button
            onClick={() => onToggleFavorite(item, 'Business overview')}
            className={`p-1 rounded-full border-2 ${
              favorites.find((fav) => fav.item === item)
                ? 'border-yellow-500 text-yellow-500'
                : 'border-gray-400 text-gray-400 hover:border-yellow-500 hover:text-yellow-500'
            }`}
          >
            <FaStar
              className={`transition duration-300 ${
                favorites.find((fav) => fav.item === item)
                  ? 'fill-current'
                  : 'fill-none stroke-current'
              }`}
            />
          </button>

          {/* Three Dots Icon */}
          <div className="relative">
            <button
              onClick={() => toggleDropdown(index)}
              className="text-gray-500 hover:text-gray-700 focus:outline-none"
            >
              <FiMoreVertical />
            </button>

            {/* Dropdown Menu */}
            {activeDropdown === index && (
              <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-md shadow-lg z-10">
                <div className="py-1">
                  <button className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left">
                    Customize
                  </button>
                  <button className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left">
                    Add to Management Reports
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default ExpensesAndVendors;
