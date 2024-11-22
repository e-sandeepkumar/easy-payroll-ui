import React, { useState } from "react";
import { FaChevronDown } from "react-icons/fa";

const ReceiptsPage = () => {
  const [activeTab, setActiveTab] = useState("For review");
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [filters, setFilters] = useState({
    fromDate: "",
    toDate: "",
    accountCategory: "",
    amountFilter: "All",
    minAmount: "",
    maxAmount: "",
  });
  const [filteredData, setFilteredData] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 5;

  const tableData = Array.from({ length: 20 }, (_, index) => ({
    receipt: `Receipt ${index + 1}`,
    createdBy: `User ${index + 1}`,
    date: `2024-11-${(index % 30) + 1}`,
    description: `Description ${index + 1}`,
    paymentAccount: index % 2 === 0 ? "Credit Card" : "Bank Account",
    amount: `${(index + 1) * 10}`,
    category: index % 2 === 0 ? "Office" : "Travel",
    action: "Edit",
  }));

  const currentPageData = (filteredData.length > 0 ? filteredData : tableData).slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage
  );

  const batchActions = ["Mark as Reviewed", "Delete", "Archive"];

  // Apply filters to the table data
  const applyFilters = () => {
    let data = [...tableData];
    const { fromDate, toDate, accountCategory, amountFilter, minAmount, maxAmount } = filters;

    // Filter by date range
    if (fromDate) {
      data = data.filter((item) => new Date(item.date) >= new Date(fromDate));
    }
    if (toDate) {
      data = data.filter((item) => new Date(item.date) <= new Date(toDate));
    }

    // Filter by account/category
    if (accountCategory) {
      data = data.filter(
        (item) =>
          item.paymentAccount.toLowerCase() === accountCategory.toLowerCase() ||
          item.category.toLowerCase() === accountCategory.toLowerCase()
      );
    }

    // Filter by amount
    if (amountFilter === "Between") {
      if (minAmount) {
        data = data.filter((item) => parseFloat(item.amount) >= parseFloat(minAmount));
      }
      if (maxAmount) {
        data = data.filter((item) => parseFloat(item.amount) <= parseFloat(maxAmount));
      }
    }

    setFilteredData(data);
    setCurrentPage(1); // Reset to the first page after applying filters
  };

  // Reset filters
  const resetFilters = () => {
    setFilters({
      fromDate: "",
      toDate: "",
      accountCategory: "",
      amountFilter: "All",
      minAmount: "",
      maxAmount: "",
    });
    setFilteredData([]);
  };

  // Pagination
  const totalPages = Math.ceil(
    (filteredData.length > 0 ? filteredData.length : tableData.length) / rowsPerPage
  );

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      {/* Tabs */}
      <div className="flex border-b border-gray-300 mb-6">
        {["For review", "Reviewed"].map((tab) => (
          <button
            key={tab}
            className={`px-4 py-2 text-sm font-medium ${
              activeTab === tab
                ? "text-green-600 border-b-2 border-green-600"
                : "text-gray-600"
            }`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Conditional Buttons */}
      {activeTab === "For review" && (
        <div className="flex justify-between items-center mb-4">
          <div className="flex space-x-4">
            {/* Batch Actions Dropdown */}
            <div className="relative">
              <button className="bg-green-500 text-white py-2 px-4 rounded flex items-center">
                Batch actions <FaChevronDown className="ml-2" />
              </button>
              <ul className="absolute bg-white border rounded shadow mt-2 hidden group-hover:block">
                {batchActions.map((action, index) => (
                  <li
                    key={index}
                    className="py-2 px-4 hover:bg-gray-100 cursor-pointer"
                  >
                    {action}
                  </li>
                ))}
              </ul>
            </div>
            <button
              className="border border-gray-300 text-gray-600 py-2 px-4 rounded"
              onClick={() => setIsFilterOpen(!isFilterOpen)}
            >
              Filter
            </button>
          </div>
          <button className="border border-green-600 text-green-600 py-2 px-4 rounded">
            Export
          </button>
        </div>
      )}

      {/* Filter Fields */}
      {isFilterOpen && (
        <div className="bg-white p-4 rounded-lg shadow mb-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* Dates */}
            <div>
              <label className="block text-sm font-medium mb-1">Dates</label>
              <div className="flex items-center space-x-2">
                <input
                  type="date"
                  value={filters.fromDate}
                  onChange={(e) =>
                    setFilters({ ...filters, fromDate: e.target.value })
                  }
                  className="border border-gray-300 rounded py-2 px-4 w-full"
                  placeholder="From"
                />
                <input
                  type="date"
                  value={filters.toDate}
                  onChange={(e) =>
                    setFilters({ ...filters, toDate: e.target.value })
                  }
                  className="border border-gray-300 rounded py-2 px-4 w-full"
                  placeholder="To"
                />
              </div>
            </div>

            {/* Account/Category */}
            <div>
              <label className="block text-sm font-medium mb-1">Account/Category</label>
              <select
                value={filters.accountCategory}
                onChange={(e) =>
                  setFilters({ ...filters, accountCategory: e.target.value })
                }
                className="border border-gray-300 rounded py-2 px-4 w-full"
              >
                <option value="">Select account/category</option>
                <option value="Credit Card">Credit Card</option>
                <option value="Bank Account">Bank Account</option>
                <option value="Office">Office</option>
                <option value="Travel">Travel</option>
              </select>
            </div>

            {/* Amount */}
            <div>
              <label className="block text-sm font-medium mb-1">Amount</label>
              <div className="flex items-center space-x-2">
                <select
                  value={filters.amountFilter}
                  onChange={(e) =>
                    setFilters({ ...filters, amountFilter: e.target.value })
                  }
                  className="border border-gray-300 rounded py-2 px-4 w-full"
                >
                  <option value="All">All</option>
                  <option value="Between">Between</option>
                </select>
                {filters.amountFilter === "Between" && (
                  <>
                    <input
                      type="number"
                      value={filters.minAmount}
                      onChange={(e) =>
                        setFilters({ ...filters, minAmount: e.target.value })
                      }
                      className="border border-gray-300 rounded py-2 px-4 w-full"
                      placeholder="Min"
                    />
                    <input
                      type="number"
                      value={filters.maxAmount}
                      onChange={(e) =>
                        setFilters({ ...filters, maxAmount: e.target.value })
                      }
                      className="border border-gray-300 rounded py-2 px-4 w-full"
                      placeholder="Max"
                    />
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-between items-center mt-4">
            <button
              className="bg-red-500 text-white py-2 px-4 rounded"
              onClick={resetFilters}
            >
              Reset
            </button>
            <button
              className="bg-green-500 text-white py-2 px-4 rounded"
              onClick={applyFilters}
            >
              Apply
            </button>
          </div>
        </div>
      )}

      {/* Table */}
      <table className="w-full bg-white rounded-lg shadow overflow-hidden">
        <thead className="bg-gray-100 text-gray-600 text-sm">
          <tr>
            <th className="text-left px-4 py-2">Receipt</th>
            <th className="text-left px-4 py-2">Created By</th>
            <th className="text-left px-4 py-2">Date</th>
            <th className="text-left px-4 py-2">Description</th>
            <th className="text-left px-4 py-2">Payment Account</th>
            <th className="text-left px-4 py-2">Amount/Tax</th>
            <th className="text-left px-4 py-2">Category</th>
            <th className="text-left px-4 py-2">Action</th>
          </tr>
        </thead>
        <tbody>
          {currentPageData.length > 0 ? (
            currentPageData.map((row, index) => (
              <tr
                key={index}
                className="border-t border-gray-200 hover:bg-gray-50"
              >
                <td className="px-4 py-2">{row.receipt}</td>
                <td className="px-4 py-2">{row.createdBy}</td>
                <td className="px-4 py-2">{row.date}</td>
                <td className="px-4 py-2">{row.description}</td>
                <td className="px-4 py-2">{row.paymentAccount}</td>
                <td className="px-4 py-2">{row.amount}</td>
                <td className="px-4 py-2">{row.category}</td>
                <td className="px-4 py-2 text-blue-500 cursor-pointer">
                  {row.action}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan="8"
                className="text-center py-4 text-gray-600 italic"
              >
                No results found
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {/* Pagination */}
      <div className="flex justify-between items-center mt-4">
        <button
          className="px-3 py-1 bg-gray-300 rounded"
          disabled={currentPage === 1}
          onClick={() => setCurrentPage((prev) => prev - 1)}
        >
          Previous
        </button>
        <span>
          Page {currentPage} of {totalPages}
        </span>
        <button
          className="px-3 py-1 bg-gray-300 rounded"
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage((prev) => prev + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default ReceiptsPage;
