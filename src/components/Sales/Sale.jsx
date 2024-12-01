import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import SalesOverview from "./SalesOverview";
import AllSales from "./AllSales";
import InvoicePage from "./InvoicePage";
import EstimatesPage from "./EstimatesPage";
import SalesOrders from "./SalesOrders";
import CustomerPage from "./CustomerPage";
import useQueryParams from "../Fragments/useQueryParams";
import menuItems from "../Fragments/menuItems";

const Sale = () => {
  const navigate = useNavigate();
    const { activeTab, pageTitle } = useQueryParams();
    const transactionsSubItems = menuItems.find((item) => item.name === "Sales")?.subItems;
    console.log(transactionsSubItems);

    // Handle tab click
    const handleTabClick = (tab) => {
      const selectedItem = transactionsSubItems.find((item) => item.path.includes(`tab=${tab}`));
      if (selectedItem) {
        navigate(selectedItem.path, { state: { title: pageTitle } });
      }
    };

  return (
    <div className="p-4">
      {/* Horizontal Navigation */}
      <div className="flex border-b border-gray-300 mb-4 space-x-4 overflow-x-auto">
      {transactionsSubItems.map((item) => (
        <button
          key={item.name}
          className={`px-4 py-2 text-sm font-medium whitespace-nowrap ${
            activeTab === item.path.split("=")[1]
              ? "text-blue-600 border-b-2 border-blue-600"
              : "text-gray-600 hover:text-blue-600"
          }`}
          onClick={() => handleTabClick(item.path.split("=")[1])}
        >
          {item.name}
        </button>
      ))}
      </div>

      {/* Content Area */}
      <div className="bg-white shadow rounded p-4">
        {activeTab === "saleOverview" && (
            <SalesOverview />
        )}
        {activeTab === "allSale" && (
            <AllSales />
        )}
        {activeTab === "invoice" && (
            <InvoicePage />
        )}
        {activeTab === "estimate" && (
            <EstimatesPage />
        )}
        {activeTab === "salesOrder" && (
            <SalesOrders />
        )}
        {activeTab === "custom" && (
            <CustomerPage />
        )}
        {activeTab === "productService" && (
            <p className="text-gray-600">
              Content for <span className="font-medium">{activeTab}</span> goes here.
            </p>
        )}

      </div>
    </div>
  );
};

export default Sale;
