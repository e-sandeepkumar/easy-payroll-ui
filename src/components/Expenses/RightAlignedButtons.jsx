import React from "react";
import { FiChevronDown } from "react-icons/fi";

const RightAlignedButtons = () => {
  return (
    <div className="flex justify-end items-center space-x-4">
      {/* Give Feedback */}
      <button className="flex items-center text-green-600 space-x-2 hover:underline">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-5 w-5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M5 13l4 4L19 7"
          />
        </svg>
        <span>Give feedback</span>
      </button>

      {/* Print Checks */}
      <div className="flex items-center border border-gray-300 rounded hover:bg-gray-100">
        <button className="px-4 py-2">Print Checks</button>
        <button className="px-2">
          <FiChevronDown />
        </button>
      </div>

      {/* New Transaction */}
      <div className="flex items-center bg-green-600 text-white rounded hover:bg-green-700">
        <button className="px-4 py-2">New Transaction</button>
        <button className="px-2">
          <FiChevronDown />
        </button>
      </div>
    </div>
  );
};

export default RightAlignedButtons;