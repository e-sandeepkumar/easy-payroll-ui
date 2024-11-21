import React, { useState } from "react";

const DateFilter = () => {
  const [showDropdown, setShowDropdown] = useState(false);
  const [selectedOption, setSelectedOption] = useState("All dates");
  const [customDates, setCustomDates] = useState({ from: "", to: "" });

  const toggleDropdown = () => {
    setShowDropdown(!showDropdown);
  };

  const handleOptionClick = (option) => {
    setSelectedOption(option);
    setShowDropdown(false); // Close the dropdown
  };

  const handleCustomDateChange = (e) => {
    const { name, value } = e.target;
    setCustomDates((prev) => ({ ...prev, [name]: value }));
  };

  const resetCustomDates = () => {
    setCustomDates({ from: "", to: "" });
    setSelectedOption("All dates");
    setShowDropdown(false);
  };

  const applyCustomDates = () => {
    if (customDates.from && customDates.to) {
      setSelectedOption(`${customDates.from} to ${customDates.to}`);
    }
    setShowDropdown(false);
  };

  return (
    <div className="relative flex items-center space-x-4">
      {/* Dropdown Toggle */}
      <button
        onClick={toggleDropdown}
        className="border border-gray-300 p-2 rounded w-36 flex justify-between items-center"
      >
        <span>{selectedOption}</span>
        <span className="text-gray-500">▼</span>
      </button>

      {/* Custom Date Range Inputs */}
      {selectedOption === "Custom" && (
        <div className="flex items-center space-x-4">
          <div>
            <label className="block text-sm text-gray-600">From</label>
            <input
              type="date"
              name="from"
              value={customDates.from}
              onChange={handleCustomDateChange}
              className="border border-gray-300 p-2 rounded w-36"
            />
          </div>
          <div>
            <label className="block text-sm text-gray-600">To</label>
            <input
              type="date"
              name="to"
              value={customDates.to}
              onChange={handleCustomDateChange}
              className="border border-gray-300 p-2 rounded w-36"
            />
          </div>
          <button
            onClick={applyCustomDates}
            className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
          >
            Apply
          </button>
          <button
            onClick={resetCustomDates}
            className="bg-gray-100 text-gray-700 px-4 py-2 rounded hover:bg-gray-200"
          >
            Reset
          </button>
        </div>
      )}

      {/* Dropdown Menu */}
      {showDropdown && (
        <div className="absolute bg-white shadow-lg border border-gray-200 mt-1 rounded w-64 z-10">
          {/* Dropdown Options */}
          <ul className="py-2">
            {["All dates", "Custom", "Today", "Yesterday", "This week", "This month", "This quarter", "This year"].map(
              (option) => (
                <li
                  key={option}
                  className={`px-4 py-2 hover:bg-gray-100 cursor-pointer ${
                    selectedOption === option ? "bg-gray-100 font-medium" : ""
                  }`}
                  onClick={() => handleOptionClick(option)}
                >
                  {option}
                </li>
              )
            )}
          </ul>
        </div>
      )}
    </div>
  );
};

export default DateFilter;
