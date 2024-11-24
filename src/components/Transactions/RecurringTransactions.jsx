import React, { useState } from "react";

const RecurringTransactions = () => {
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCriteria, setFilterCriteria] = useState({
    templateType: "All",
    transactionType: "All",
  });

  const [showNewModal, setShowNewModal] = useState(false);
  const [transactionType, setTransactionType] = useState("Bill");

  const handleNewButtonClick = () => {
      setShowNewModal(true);
    };

    const closeNewModal = () => {
      setShowNewModal(false);
    };

  const [transactions] = useState([
    {
      templateName: "Monthly Building Lease",
      type: "Scheduled",
      txnType: "Bill",
      interval: "Every Month",
      previousDate: "11/11/2024",
      nextDate: "11/11/2024",
      customerVendor: "Hall Properties",
      amount: "900.00",
    },
    {
      templateName: "Telephone Bill",
      type: "Scheduled",
      txnType: "Bill",
      interval: "Every Month",
      previousDate: "11/11/2024",
      nextDate: "11/11/2024",
      customerVendor: "Cal Telephone",
      amount: "74.36",
    },
  ]);

  const [currentPage, setCurrentPage] = useState(1);
  const transactionsPerPage = 1;

  const applyFilters = () => {
    setShowFilterModal(false);
    setCurrentPage(1);
  };

  const resetFilters = () => {
    setFilterCriteria({ templateType: "All", transactionType: "All" });
  };

  const filteredTransactions = transactions.filter((transaction) => {
    const matchesTemplateType =
      filterCriteria.templateType === "All" ||
      transaction.templateName === filterCriteria.templateType;
    const matchesTransactionType =
      filterCriteria.transactionType === "All" ||
      transaction.txnType === filterCriteria.transactionType;
    const matchesSearchTerm = transaction.templateName
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    return matchesTemplateType && matchesTransactionType && matchesSearchTerm;
  });

  const indexOfLastTransaction = currentPage * transactionsPerPage;
  const indexOfFirstTransaction = indexOfLastTransaction - transactionsPerPage;
  const currentTransactions = filteredTransactions.slice(
    indexOfFirstTransaction,
    indexOfLastTransaction
  );

  const totalPages = Math.ceil(filteredTransactions.length / transactionsPerPage);

  return (
    <div className="p-6">
      {/* Header Section */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold"></h2>
        <div className="flex space-x-4">
          <button className="text-green-600 hover:underline">Give feedback</button>
          <div className="relative">
            <button className="border px-4 py-2 rounded-md bg-white shadow-sm text-gray-700">
              Reminder List ▼
            </button>
          </div>
          <button onClick={handleNewButtonClick} className="bg-green-600 text-white px-4 py-2 rounded-md">New</button>
        </div>
      </div>

      {/* Filter Button and Search Box */}
      <div className="flex items-center space-x-4 mb-6">
        <button
          onClick={() => setShowFilterModal(true)}
          className="bg-gray-200 px-4 py-2 rounded-md hover:bg-gray-300"
        >
          Filter
        </button>
        <input
          type="text"
          placeholder="Search by Template Name"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="border rounded-md px-4 py-2 w-1/3"
        />
      </div>

      {/* Filter Modal */}
      {showFilterModal && (
        <div className="fixed inset-0 bg-gray-800 bg-opacity-50 flex items-center justify-center">
          <div className="bg-white rounded-lg p-6 w-1/3 shadow-lg">
            <h3 className="text-lg font-bold mb-4">Recurring Transactions</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Template Type
                </label>
                <select
                  value={filterCriteria.templateType}
                  onChange={(e) =>
                    setFilterCriteria({
                      ...filterCriteria,
                      templateType: e.target.value,
                    })
                  }
                  className="border rounded-md px-4 py-2 w-full"
                >
                  <option value="All">All</option>
                  <option value="Monthly Building Lease">Monthly Building Lease</option>
                  <option value="Telephone Bill">Telephone Bill</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Transaction Type
                </label>
                <select
                  value={filterCriteria.transactionType}
                  onChange={(e) =>
                    setFilterCriteria({
                      ...filterCriteria,
                      transactionType: e.target.value,
                    })
                  }
                  className="border rounded-md px-4 py-2 w-full"
                >
                  <option value="All">All</option>
                  <option value="Bill">Bill</option>
                </select>
              </div>
            </div>
            <div className="flex justify-between items-center mt-6">
              <button
                onClick={resetFilters}
                className="bg-gray-200 px-4 py-2 rounded-md hover:bg-gray-300"
              >
                Reset
              </button>
              <button
                onClick={applyFilters}
                className="bg-green-600 text-white px-4 py-2 rounded-md"
              >
                Apply
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Table Section */}
      <table className="table-auto w-full border-collapse border border-gray-300">
        <thead>
          <tr className="bg-gray-100">
            <th className="border border-gray-300 px-4 py-2">TEMPLATE NAME</th>
            <th className="border border-gray-300 px-4 py-2">TYPE</th>
            <th className="border border-gray-300 px-4 py-2">TXN TYPE</th>
            <th className="border border-gray-300 px-4 py-2">INTERVAL</th>
            <th className="border border-gray-300 px-4 py-2">PREVIOUS DATE</th>
            <th className="border border-gray-300 px-4 py-2">NEXT DATE</th>
            <th className="border border-gray-300 px-4 py-2">CUSTOMER/VENDOR</th>
            <th className="border border-gray-300 px-4 py-2">AMOUNT</th>
            <th className="border border-gray-300 px-4 py-2">ACTION</th>
          </tr>
        </thead>
        <tbody>
          {currentTransactions.map((transaction, index) => (
            <tr key={index} className="text-center">
              <td className="border border-gray-300 px-4 py-2">{transaction.templateName}</td>
              <td className="border border-gray-300 px-4 py-2">{transaction.type}</td>
              <td className="border border-gray-300 px-4 py-2">{transaction.txnType}</td>
              <td className="border border-gray-300 px-4 py-2">{transaction.interval}</td>
              <td className="border border-gray-300 px-4 py-2">{transaction.previousDate}</td>
              <td className="border border-gray-300 px-4 py-2">{transaction.nextDate}</td>
              <td className="border border-gray-300 px-4 py-2">{transaction.customerVendor}</td>
              <td className="border border-gray-300 px-4 py-2">{transaction.amount}</td>
              <td className="border border-gray-300 px-4 py-2">
                <button className="text-blue-500 hover:underline">Edit</button>
              </td>
            </tr>
          ))}
          {currentTransactions.length === 0 && (
            <tr>
              <td colSpan="9" className="text-center py-4 text-gray-500">
                No results found
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {/* Pagination */}
      <div className="flex justify-between items-center mt-4">
        <span className="text-gray-600">
          Page {currentPage} of {totalPages}
        </span>
        <div className="flex space-x-2">
          {Array.from({ length: totalPages }, (_, index) => (
            <button
              key={index}
              onClick={() => setCurrentPage(index + 1)}
              className={`px-3 py-1 border rounded ${
                currentPage === index + 1
                  ? "bg-blue-500 text-white"
                  : "bg-gray-100 text-gray-700"
              }`}
            >
              {index + 1}
            </button>
          ))}
        </div>
      </div>

      {/* New Modal */}
        {showNewModal && (
          <div className="fixed inset-0 bg-gray-800 bg-opacity-50 flex items-center justify-center">
            <div className="bg-white rounded-lg p-6 w-1/3 shadow-lg">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold">Select Transaction Type</h3>
                <button
                  onClick={closeNewModal}
                  className="text-gray-500 hover:text-gray-800 text-xl font-bold"
                >
                  &times;
                </button>
              </div>
              <p className="text-sm text-gray-600 mb-4">
                Select the type of template to create
              </p>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Transaction Type
                </label>
                <select
                  value={transactionType}
                  onChange={(e) => setTransactionType(e.target.value)}
                  className="border rounded-md px-4 py-2 w-full"
                >
                  <option value="Bill">Bill</option>
                  <option value="Invoice">Invoice</option>
                  <option value="Estimate">Estimate</option>
                </select>
              </div>
              <div className="flex justify-end space-x-4">
                <button
                  onClick={closeNewModal}
                  className="bg-gray-200 px-4 py-2 rounded-md hover:bg-gray-300"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    closeNewModal();
                    alert(`Transaction Type: ${transactionType}`);
                  }}
                  className="bg-green-600 text-white px-4 py-2 rounded-md"
                >
                  OK
                </button>
              </div>
            </div>
          </div>
        )}

    </div>
  );
};

export default RecurringTransactions;
