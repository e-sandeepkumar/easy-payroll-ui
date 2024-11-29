import React, { useState } from "react";
import ExpensesPage from "./ExpensesPage";
import Bills from "./Bills";
import VendorsPage from "./VendorsPage";
import Contractors from "./Contractors";
import FillingsPage from "./FillingsPage";

const Expense = () => {
  const subItems = [
    "Expenses",
    "Bills",
    "Vendors",
    "Contractors",
    "Mileage",
  ];

  const [activeTab, setActiveTab] = useState(subItems[0]); // Default to the first sub-item

  return (
    <div className="p-4">
      {/* Horizontal Navigation */}
      <div className="flex border-b border-gray-300 mb-4 space-x-4 overflow-x-auto">
        {subItems.map((item, index) => (
          <button
            key={index}
            className={`px-4 py-2 text-sm font-medium whitespace-nowrap ${
              activeTab === item
                ? "text-blue-600 border-b-2 border-blue-600"
                : "text-gray-600 hover:text-blue-600"
            }`}
            onClick={() => setActiveTab(item)}
          >
            {item}
          </button>
        ))}
      </div>

      {/* Content Area */}
      <div className="bg-white shadow rounded p-4">
        <h2 className="text-lg font-bold mb-4">{activeTab}</h2>
        {activeTab === "Expenses" && (
            <ExpensesPage />
        )}
        {activeTab === "Bills" && (
            <Bills />
        )}
        {activeTab === "Vendors" && (
            <VendorsPage />
        )}
        {activeTab === "Contractors" && (
            <Contractors />
        )}
        {activeTab === "Mileage" && (
            <FillingsPage />
        )}
      </div>
    </div>
  );
};

export default Expense;
