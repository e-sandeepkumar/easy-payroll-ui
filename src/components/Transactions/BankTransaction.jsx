import React, { useState } from "react";
import { FiRefreshCw, FiSettings } from "react-icons/fi";
import DateFilter from "./DateFilter";
import { FaUniversity } from "react-icons/fa";


const BankTransaction = () => {
    const [transactionType, setTransactionType] = useState("All transactions");
      const [searchText, setSearchText] = useState("");

      const handleRefresh = () => {
        // Reset all filters
        setTransactionType("All transactions");
        setSearchText("");
        window.location.reload(); // Optionally refresh the whole page
      };
  return (
    <div className="p-4">

      {/* Account Overview Cards */}
      <div className="grid grid-cols-3 gap-4 mb-4">
        {/* Checking Account */}
        <div className="p-4 bg-gray-100 rounded shadow-md">
          <h2 className="font-bold text-lg flex items-center">
            <FaUniversity className="mr-2 text-blue-600 text-xl" /> Checking
          </h2>
          <p className="text-xl font-bold text-red-600">-3,621.93</p>
          <p className="text-gray-600">Bank Balance</p>
          <p className="text-lg font-bold mt-2">$1,201.00</p>
          <p className="text-gray-600">In QuickBooks</p>
          <p className="text-right text-gray-500 mt-2">25</p>
        </div>

        {/* Savings Account */}
        <div className="p-4 bg-blue-100 rounded shadow-md">
          <h2 className="font-bold text-lg flex items-center">
            <FaUniversity className="mr-2 text-blue-600 text-xl" /> Savings
          </h2>
          <p className="text-xl font-bold text-blue-600">$200.00</p>
          <p className="text-gray-600">Bank Balance</p>
          <p className="text-lg font-bold mt-2">$800.00</p>
          <p className="text-gray-600">In QuickBooks</p>
          <p className="text-right text-gray-500 mt-2">1</p>
        </div>

        {/* Mastercard */}
        <div className="p-4 bg-gray-100 rounded shadow-md">
          <h2 className="font-bold text-lg flex items-center">
            <FaUniversity className="mr-2 text-blue-600 text-xl" /> Mastercard
          </h2>
          <p className="text-xl font-bold text-gray-800">$304.96</p>
          <p className="text-gray-600">Bank Balance</p>
          <p className="text-lg font-bold mt-2">$157.72</p>
          <p className="text-gray-600">In QuickBooks</p>
          <p className="text-right text-gray-500 mt-2">7</p>
        </div>
      </div>

      {/* Tabs Section */}
      <div className="flex space-x-4 text-sm font-medium mb-4">
        <button className="py-2 px-4 bg-gray-100 rounded">For review (1)</button>
        <button className="py-2 px-4 hover:bg-gray-100 rounded">Categorized</button>
        <button className="py-2 px-4 hover:bg-gray-100 rounded">Excluded</button>
      </div>

      {/* Filters Section */}
      <div className="flex items-center space-x-4 mb-4">
        <DateFilter />
        <select className="border border-gray-300 p-2 rounded w-36"
        value={transactionType}
        onChange={(e) => setTransactionType(e.target.value)}
        >
          <option>All transactions (1)</option>
          <option>Deposits</option>
          <option>Payments</option>
        </select>
        <input
          type="text"
          placeholder="Search by description, check number, or amount"
          className="border border-gray-300 p-2 rounded flex-1"
          value={searchText}
                    onChange={(e) => setSearchText(e.target.value)}
        />
        {/* Refresh Button */}
        <button
          onClick={handleRefresh}
          className="p-2 bg-gray-100 rounded hover:bg-gray-200"
        >
          <FiRefreshCw className="text-gray-600 text-xl" />
        </button>

        {/* Settings Button */}
        <button className="p-2 bg-gray-100 rounded hover:bg-gray-200">
          <FiSettings className="text-gray-600 text-xl" />
        </button>
      </div>

      {/* Transactions Table */}
      <div className="border border-gray-300 rounded">
        <table className="w-full text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="py-2 px-4 text-left">Date</th>
              <th className="py-2 px-4 text-left">Description</th>
              <th className="py-2 px-4 text-left">Payee</th>
              <th className="py-2 px-4 text-left">Categorize or Match</th>
              <th className="py-2 px-4 text-left">Spent</th>
              <th className="py-2 px-4 text-left">Received</th>
              <th className="py-2 px-4 text-left">Action</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="py-2 px-4">10/26/2024</td>
              <td className="py-2 px-4">Deposit</td>
              <td className="py-2 px-4">---</td>
              <td className="py-2 px-4">
                <span className="bg-green-100 text-green-700 px-2 py-1 rounded">
                  1 match found
                </span>
              </td>
              <td className="py-2 px-4">---</td>
              <td className="py-2 px-4">$200.00</td>
              <td className="py-2 px-4 text-blue-600 cursor-pointer">Match</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Footer Links */}
      <div className="flex justify-between mt-4 text-sm text-blue-600">
        <div className="space-x-4">
          <a href="#" className="hover:underline">Video tutorials</a>
          <a href="#" className="hover:underline">Take a tour</a>
          <a href="#" className="hover:underline">Go to bank register</a>
        </div>
        <div>
          <span>1-1 of 1 items</span>
        </div>
      </div>
    </div>
  );
};

export default BankTransaction;
