import React, { useState } from "react";
import { FiDownload, FiPrinter, FiSettings } from "react-icons/fi";
import RightAlignedButtons from "./RightAlignedButtons";

const mockExpenses = Array.from({ length: 50 }, (_, index) => ({
  date: `11/${25 - index}/2024`,
  type: index % 2 === 0 ? "Credit Card Expense" : "Credit Card Credit",
  no: index + 1,
  payee: `Vendor ${index + 1}`,
  category: index % 3 === 0 ? "Automobile:Fuel" : "Checking",
  total: `$${(Math.random() * 100).toFixed(2)}`,
  status: index % 3 === 0 ? "Approved" : index % 3 === 1 ? "Pending" : "Rejected",
}));

const ExpensesPage = () => {
  const [expenses] = useState(mockExpenses);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);
  const [visibleColumns, setVisibleColumns] = useState([
    "date",
    "type",
    "payee",
    "category",
    "total",
  ]);
  const [filter, setFilter] = useState("All transactions");
  const [isFilterModalOpen, setFilterModalOpen] = useState(false);
  const [isColumnModalOpen, setColumnModalOpen] = useState(false);

  // Filtered data based on dropdown
  const filteredExpenses =
    filter === "All transactions"
      ? expenses
      : expenses.filter((expense) => expense.type === filter);

  // Pagination
  const totalPages = Math.ceil(filteredExpenses.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentItems = filteredExpenses.slice(
    startIndex,
    startIndex + itemsPerPage
  );
  const [showNewTransactionDropdown, setShowNewTransactionDropdown] =
      useState(false);
  const toggleNewTransactionDropdown = () => {
      setShowNewTransactionDropdown(!showNewTransactionDropdown);
    };


  const changePage = (newPage) => {
    if (newPage > 0 && newPage <= totalPages) {
      setCurrentPage(newPage);
    }
  };

  const toggleColumnVisibility = (column) => {
    setVisibleColumns((prevColumns) =>
      prevColumns.includes(column)
        ? prevColumns.filter((col) => col !== column)
        : [...prevColumns, column]
    );
  };

  const downloadTable = () => {
    const csvContent =
      "data:text/csv;charset=utf-8," +
      ["DATE,TYPE,PAYEE,CATEGORY,TOTAL"]
        .concat(
          expenses.map(
            (expense) =>
              `${expense.date},${expense.type},${expense.payee},${expense.category},${expense.total}`
          )
        )
        .join("\n");

    const link = document.createElement("a");
    link.href = encodeURI(csvContent);
    link.download = "expenses.csv";
    link.click();
  };

  const printTable = () => {
    window.print();
  };

  return (
    <div className="p-4">
      {/* Header Section */}
      <div className="flex justify-between items-center">
        <h1 className="text-xl font-bold">Expenses</h1>

        {/* Filter Dropdown and Icons */}
        <div className="flex items-center space-x-4">
          {/* Filter Dropdown */}
          <select
            className="border border-gray-300 rounded p-2"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="All transactions">All transactions</option>
            <option value="Credit Card Expense">Credit Card Expense</option>
            <option value="Credit Card Credit">Credit Card Credit</option>
          </select>

          {/* Filter Icon */}
          <button
            className="p-2 bg-gray-200 rounded hover:bg-gray-300"
            onClick={() => setFilterModalOpen(true)}
          >
            <span className="material-icons">filter_list</span>
          </button>

          {/* Download Icon */}
          <button
            className="p-2 bg-gray-200 rounded hover:bg-gray-300"
            onClick={downloadTable}
          >
            <FiDownload size={20} />
          </button>

          {/* Print Icon */}
          <button
            className="p-2 bg-gray-200 rounded hover:bg-gray-300"
            onClick={printTable}
          >
            <FiPrinter size={20} />
          </button>

          {/* Column Config Icon */}
          <button
            className="p-2 bg-gray-200 rounded hover:bg-gray-300"
            onClick={() => setColumnModalOpen(true)}
          >
            <FiSettings size={20} />
          </button>
        </div>
      </div>
      <div className="flex items-center justify-start mt-6 space-x-4">
          <RightAlignedButtons />
          </div>

      {/* Filter Modal */}
      {isFilterModalOpen && (
        <div className="fixed inset-0 bg-gray-800 bg-opacity-50 flex justify-center items-center">
          <div className="bg-white w-1/3 p-4 rounded shadow-lg">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-bold">Advanced Filter</h2>
              <button
                onClick={() => setFilterModalOpen(false)}
                className="text-gray-500"
              >
                ✖
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium">Status</label>
                <select className="w-full border border-gray-300 rounded p-2">
                  <option value="all">All statuses</option>
                  <option value="Approved">Approved</option>
                  <option value="Pending">Pending</option>
                  <option value="Rejected">Rejected</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium">Date</label>
                <input
                  type="date"
                  className="w-full border border-gray-300 rounded p-2"
                />
              </div>
            </div>
            <div className="mt-4 flex justify-end">
              <button
                className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
                onClick={() => setFilterModalOpen(false)}
              >
                Apply
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Column Config Modal */}
      {isColumnModalOpen && (
        <div className="fixed inset-0 bg-gray-800 bg-opacity-50 flex justify-center items-center">
          <div className="bg-white w-1/3 p-4 rounded shadow-lg">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-bold">Configure Columns</h2>
              <button
                onClick={() => setColumnModalOpen(false)}
                className="text-gray-500"
              >
                ✖
              </button>
            </div>
            <div className="space-y-2">
              {["date", "type", "payee", "category", "total"].map((column) => (
                <div key={column}>
                  <label className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      checked={visibleColumns.includes(column)}
                      onChange={() => toggleColumnVisibility(column)}
                    />
                    <span className="capitalize">{column}</span>
                  </label>
                </div>
              ))}
            </div>
            <div className="mt-4 flex justify-end">
              <button
                className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
                onClick={() => setColumnModalOpen(false)}
              >
                Apply
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Expenses Table */}
      <table className="w-full mt-4 bg-white shadow-md rounded border border-gray-300 border-collapse">
        <thead>
          <tr className="bg-gray-100 border border-gray-300">
            {visibleColumns.includes("date") && (
              <th className="p-2 border border-gray-300 text-left">DATE</th>
            )}
            {visibleColumns.includes("type") && (
              <th className="p-2 border border-gray-300 text-left">TYPE</th>
            )}
            {visibleColumns.includes("payee") && (
              <th className="p-2 border border-gray-300 text-left">PAYEE</th>
            )}
            {visibleColumns.includes("category") && (
              <th className="p-2 border border-gray-300 text-left">CATEGORY</th>
            )}
            {visibleColumns.includes("total") && (
              <th className="p-2 border border-gray-300 text-right">TOTAL</th>
            )}
          </tr>
        </thead>
        <tbody>
          {currentItems.map((expense, index) => (
            <tr
              key={index}
              className={`border-b hover:bg-gray-50 ${
                index % 2 === 0 ? "bg-gray-50" : "bg-white"
              }`}
            >
              {visibleColumns.includes("date") && (
                <td className="p-2 border border-gray-300 text-left">
                  {expense.date}
                </td>
              )}
              {visibleColumns.includes("type") && (
                <td className="p-2 border border-gray-300 text-left">
                  {expense.type}
                </td>
              )}
              {visibleColumns.includes("payee") && (
                <td className="p-2 border border-gray-300 text-left">
                  {expense.payee}
                </td>
              )}
              {visibleColumns.includes("category") && (
                <td className="p-2 border border-gray-300 text-left">
                  {expense.category}
                </td>
              )}
              {visibleColumns.includes("total") && (
                <td className="p-2 border border-gray-300 text-right">
                  {expense.total}
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>

      {/* Pagination Controls */}
      <div className="flex justify-between items-center mt-4">
        <button
          className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
          onClick={() => changePage(currentPage - 1)}
          disabled={currentPage === 1}
        >
          Previous
        </button>
        <span>
          Page {currentPage} of {totalPages}
        </span>
        <button
          className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
          onClick={() => changePage(currentPage + 1)}
          disabled={currentPage === totalPages}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default ExpensesPage;
