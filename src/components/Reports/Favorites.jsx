import React, { useState } from 'react';
import { FaStar } from 'react-icons/fa'; // Import star icon from React Icons
import { FiMoreVertical } from 'react-icons/fi'; // Import three dots icon from React Icons

const Favorites = () => {
  const [favorites, setFavorites] = useState([
    { title: 'Accounts receivable aging summary', selected: true },
    { title: 'Balance Sheet', selected: true },
    { title: 'Profit and Loss', selected: false },
  ]);

  const [activeDropdown, setActiveDropdown] = useState(null); // Track which dropdown is active

  const toggleFavorite = (index) => {
    setFavorites((prevFavorites) =>
      prevFavorites.map((item, idx) =>
        idx === index ? { ...item, selected: !item.selected } : item
      )
    );
  };

  const toggleDropdown = (index) => {
    setActiveDropdown((prev) => (prev === index ? null : index));
  };

  return (
    <div>
      <div className="flex flex-col space-y-4">
        {favorites.map((item, index) => (
          <div
            key={index}
            className="relative flex items-center justify-between border-b pb-2"
          >
            {/* Title (left-aligned) */}
            <span className="text-sm text-gray-700">{item.title}</span>

            {/* Star Icon */}
            <button
              onClick={() => toggleFavorite(index)}
              className={`p-1 rounded-full border-2 ${
                item.selected
                  ? 'border-yellow-500 text-yellow-500'
                  : 'border-gray-400 text-gray-400 hover:border-yellow-500 hover:text-yellow-500'
              } focus:outline-none`}
            >
              <FaStar
                className={`transition duration-300 ${
                  item.selected ? 'fill-current' : 'fill-none stroke-current'
                }`}
              />
            </button>

            {/* Three dots */}
            <div className="relative">
              <button
                onClick={() => toggleDropdown(index)}
                className="text-gray-500 focus:outline-none"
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
                      Add to Management reports
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4">
        <img
          src="/path/to/image.png" // Replace with actual image path
          alt="Favorites"
          className="w-full h-auto"
        />
      </div>
    </div>
  );
};

export default Favorites;
