import React, { useState } from "react";
import SalesOverview from "./SalesOverview";
import AllSales from "./AllSales";
import InvoicePage from "./InvoicePage";
import EstimatesPage from "./EstimatesPage";
import SalesOrders from "./SalesOrders";
import CustomerPage from "./CustomerPage";

const Sale = () => {
  const subItems = [
    "Overview",
    "All Sales",
    "Invoices",
    "Estimates",
    "Sales Orders",
    "Recurring Payments",
    "Customers",
    "Product & services",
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
        <p className="text-gray-600">
          Content for <span className="font-medium">{activeTab}</span> goes here.
        </p>
        {activeTab === "Overview" && (
            <SalesOverview />
        )}
        {activeTab === "All Sales" && (
            <AllSales />
        )}
        {activeTab === "Invoices" && (
            <InvoicePage />
        )}
        {activeTab === "Estimates" && (
            <EstimatesPage />
        )}
        {activeTab === "Sales Orders" && (
            <SalesOrders />
        )}
        {activeTab === "Customers" && (
            <CustomerPage />
        )}
      </div>
    </div>
  );
};

export default Sale;
