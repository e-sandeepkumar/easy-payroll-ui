import React, { useState } from 'react';
import { FaStar } from 'react-icons/fa'; // Star icon
import { FiMoreVertical } from 'react-icons/fi'; // Three dots icon

const BusinessOverview = () => {
  const [items, setItems] = useState([
    { title: 'Audit Log', selected: false },
    { title: 'Balance Sheet', selected: false },
    { title: 'Balance Sheet Comparison', selected: false },
    { title: 'Balance Sheet Detail', selected: false },
    { title: 'Balance Sheet Summary', selected: false },
    { title: 'Statement of Cash Flows', selected: false },
    { title: 'Business Snapshot', selected: false },
    { title: 'Profit and Loss', selected: false },
  ]);

  const [activeDropdown, setActiveDropdown] = useState(null); // Track active dropdown

  const toggleFavorite = (index) => {
    setItems((prevItems) =>
      prevItems.map((item, idx) =>
        idx === index ? { ...item, selected: !item.selected } : item
      )
    );
  };

  const toggleDropdown = (index) => {
    setActiveDropdown((prev) => (prev === index ? null : index));
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-2xl font-semibold mb-4">Business Overview</h1>

      <div className="grid grid-cols-2 gap-6">
        {items.map((item, index) => (
          <div key={index} className="relative flex items-center justify-between border-b pb-2">
            {/* Title */}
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
    </div>
  );
};

export default BusinessOverview;
