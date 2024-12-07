import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useLocation, useNavigate } from "react-router-dom";

const BudgetModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;
  const navigate = useNavigate();

  return (
    <div className="fixed inset-0 bg-gray-800 bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white w-full h-full relative rounded-lg p-6 overflow-auto">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-800"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>

        {/* Modal Content */}
        <h2 className="text-2xl font-bold mb-4">
          How do you want to set up your budget?
        </h2>
        <p className="text-gray-600 mb-6">
          Select your preferred options for budget setup.
        </p>

        {/* Form Options */}
        <div className="space-y-6">
          {/* Budget Type */}
          <div className="flex items-center">
            <label className="w-1/3 text-left font-medium">Budget type</label>
            <div className="flex items-center space-x-4">
              <label className="flex items-center space-x-2">
                <input type="radio" name="budgetType" className="form-radio" />
                <span>Profit and loss</span>
              </label>
              <label className="flex items-center space-x-2">
                <input type="radio" name="budgetType" className="form-radio" />
                <span>Balance sheet</span>
              </label>
            </div>
          </div>

          {/* Period */}
          <div className="flex items-center">
            <label className="w-1/3 text-left font-medium">Period</label>
            <select className="form-select w-1/3 border-gray-300 rounded-lg">
              <option>FY 2024 (Jan 2024 - Dec 2024)</option>
              <option>FY 2023 (Jan 2023 - Dec 2023)</option>
            </select>
          </div>

          {/* Budget Format */}
          <div className="flex items-center">
            <label className="w-1/3 text-left font-medium">Budget format</label>
            <div className="flex items-center space-x-4">
              <label className="flex items-center space-x-2">
                <input type="radio" name="budgetFormat" className="form-radio" />
                <span>Consolidated</span>
              </label>
              <label className="flex items-center space-x-2">
                <input type="radio" name="budgetFormat" className="form-radio" />
                <span>Subdivided</span>
              </label>
            </div>
          </div>

          {/* Pre-fill Data */}
          <div className="flex items-center">
            <label className="w-1/3 text-left font-medium">Pre-fill data</label>
            <select className="form-select w-1/3 border-gray-300 rounded-lg">
              <option>(Optional) Select...</option>
            </select>
          </div>
        </div>

        {/* Buttons */}
        <div className="mt-6 flex justify-between">
          <button
            onClick={onClose}
            className="px-6 py-2 bg-gray-200 rounded-lg hover:bg-gray-300"
          >
            Cancel
          </button>
          <button className="px-6 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600"
            onClick={() => navigate("/budget-details")}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default BudgetModal;
