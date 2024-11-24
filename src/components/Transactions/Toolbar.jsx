import React, { useState } from "react";
import { FaChevronDown } from "react-icons/fa";

const Toolbar = ({ onImport }) => {
  const [isNewDropdownOpen, setIsNewDropdownOpen] = useState(false);
  const [isBatchDropdownOpen, setIsBatchDropdownOpen] = useState(false);

  return (
    <div className="flex justify-between items-center mb-4">
      {/* Left Side */}
      <div className="flex items-center space-x-4">
        {/* Batch Actions Dropdown */}
        <div className="relative">
          <button
            className="bg-gray-300 text-black py-2 px-4 rounded flex items-center"
            onClick={() => setIsBatchDropdownOpen(!isBatchDropdownOpen)}
          >
            Batch actions <FaChevronDown className="ml-2" />
          </button>
          {isBatchDropdownOpen && (
            <ul className="absolute left-0 mt-2 w-48 bg-white border rounded shadow-lg z-50">
              <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                Action 1
              </li>
              <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                Action 2
              </li>
            </ul>
          )}
        </div>

        {/* Search Bar */}
        <input
          type="text"
          placeholder="Filter by name or number"
          className="border border-gray-300 rounded py-2 px-3 w-60"
        />

        {/* Filter Dropdown */}
        <select
          className="border border-gray-300 rounded py-2 px-3"
        >
          <option value="All">All</option>
          <option value="Bank">Bank</option>
          <option value="Accounts receivable (A/R)">
            Accounts receivable (A/R)
          </option>
          <option value="Other Current Assets">Other Current Assets</option>
        </select>
      </div>

      {/* Right Side */}
      <div className="flex items-center space-x-4">
        {/* Feedback */}
        <button className="text-blue-500 hover:underline">Feedback</button>

        {/* Run Report */}
        <button className="bg-green-500 text-white py-2 px-4 rounded">
          Run report
        </button>

        {/* New Dropdown */}
        <div className="relative">
          <button
            className="bg-green-500 text-white py-2 px-4 rounded flex items-center"
            onClick={() => setIsNewDropdownOpen(!isNewDropdownOpen)}
          >
            New <FaChevronDown className="ml-2" />
          </button>
          {isNewDropdownOpen && (
            <ul className="absolute right-0 mt-2 w-48 bg-white border rounded shadow-lg z-50">
              <li
                className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                onClick={onImport}
              >
                Import
              </li>
              <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                Create new
              </li>
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};

export default Toolbar;
