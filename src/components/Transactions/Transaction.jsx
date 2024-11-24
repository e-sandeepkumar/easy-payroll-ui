import React, { useState } from "react";
import BankTransaction from "./BankTransaction";
import AppTransaction from "./AppTransaction";
import ReceiptsPage from "./ReceiptsPage";
import RulesPage from "./RulesPage";
import ChartOfAccounts from "./ChartOfAccounts";
import RecurringTransactions from "./RecurringTransactions";

const Transaction = () => {
  const subItems = [
    "Bank transaction",
    "App transaction",
    "Receipts",
    "Reconcile",
    "Rules",
    "Chart of accounts",
    "Recurring transactions",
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

          {activeTab === "Bank transaction" && (
              <BankTransaction />
          )}
          {activeTab === "App transaction" && (
              <AppTransaction />
          )}
          {activeTab === "Receipts" && (
              <ReceiptsPage />
          )}
          {activeTab === "Rules" && (
              <RulesPage />
          )}
          {activeTab === "Chart of accounts" && (
              <ChartOfAccounts />
          )}
          {activeTab === "Recurring transactions" && (
              <RecurringTransactions />
          )}
          {activeTab === "Reconcile" && (
              <span className="font-medium">Under construction.</span>
          )}

        </p>
      </div>
    </div>
  );
};

export default Transaction;
