import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import BankTransaction from "./BankTransaction";
import AppTransaction from "./AppTransaction";
import ReceiptsPage from "./ReceiptsPage";
import RulesPage from "./RulesPage";
import ChartOfAccounts from "./ChartOfAccounts";
import RecurringTransactions from "./RecurringTransactions";
import useQueryParams from "../Fragments/useQueryParams";
import menuItems from "../Fragments/menuItems";

const Transaction = () => {

  const navigate = useNavigate();
  const { activeTab, pageTitle } = useQueryParams();
  const transactionsSubItems = menuItems.find((item) => item.name === "Transactions")?.subItems;
  console.log(transactionsSubItems);

  // Handle tab click
  const handleTabClick = (tab) => {
    const selectedItem = transactionsSubItems.find((item) => item.path.includes(`tab=${tab}`));
    if (selectedItem) {
      navigate(selectedItem.path, { state: { title: pageTitle } });
    }
  };

  //const [activeTab, setActiveTab] = useState(subItems[0]); // Default to the first sub-item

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

        <p className="text-gray-600">

          {activeTab === "bankTranc" && (
              <BankTransaction />
          )}
          {activeTab === "appTranc" && (
              <AppTransaction />
          )}
          {activeTab === "receipts" && (
              <ReceiptsPage />
          )}
          {activeTab === "rules" && (
              <RulesPage />
          )}
          {activeTab === "chartAcc" && (
              <ChartOfAccounts />
          )}
          {activeTab === "recurTrans" && (
              <RecurringTransactions />
          )}
          {activeTab === "reconcile" && (
              <span className="font-medium">Under construction.</span>
          )}

        </p>
      </div>
    </div>
  );
};

export default Transaction;
