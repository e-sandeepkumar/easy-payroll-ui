import React, { useState } from "react";
import NewAccountModal from "./NewAccountModal";

const ChartOfAccounts = () => {
  const allData = [
    { name: "Checking", accountType: "Bank", detailType: "Checking", polmmalaServiceBalance: "$1,201.00", bankBalance: "-$3,621.93" },
    { name: "Savings", accountType: "Bank", detailType: "Savings", polmmalaServiceBalance: "$800.00", bankBalance: "$200.00" },
    { name: "Accounts Receivable (A/R)", accountType: "Accounts receivable (A/R)", detailType: "Accounts Receivable (A/R)", polmmalaServiceBalance: "$5,281.52", bankBalance: "" },
    { name: "Inventory Asset", accountType: "Other Current Assets", detailType: "Inventory", polmmalaServiceBalance: "$596.25", bankBalance: "" },
    { name: "Prepaid Expenses", accountType: "Other Current Assets", detailType: "Prepaid Expenses", polmmalaServiceBalance: "$0.00", bankBalance: "" },
  ];

  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [showDropdown, setShowDropdown] = useState(false);
  const [showImportModal, setShowImportModal] = useState(false);
  const rowsPerPage = 3; // Number of rows per page
  const [showNewAccountModal, setShowNewAccountModal] = useState(false);

  // Filter rows based on search term
  const filteredData = allData.filter((item) =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Pagination logic
  const indexOfLastRow = currentPage * rowsPerPage;
  const indexOfFirstRow = indexOfLastRow - rowsPerPage;
  const currentData = filteredData.slice(indexOfFirstRow, indexOfLastRow);

  const totalPages = Math.ceil(filteredData.length / rowsPerPage);

  const handleImport = (event) => {
    event.preventDefault();
    alert("Import functionality triggered!");
    setShowImportModal(false); // Close the modal
  };
  const handleSave = () => {
    alert("New account saved!");
    setShowNewAccountModal(false);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="bg-white rounded-lg shadow-md">
        {/* Top Actions */}
        <div className="p-4 flex justify-between items-center border-b">
          {/* Left Actions */}
          <div className="flex items-center space-x-4">
            <button className="bg-gray-200 text-gray-800 px-4 py-2 rounded-md">
              Batch Actions
            </button>
            <input
              type="text"
              placeholder="Filter by name or number"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="border rounded-md p-2"
            />
            <select className="border rounded-md p-2">
              <option value="All">All</option>
            </select>
          </div>

          {/* Right Actions */}
          <div className="flex items-center space-x-4">
            <button className="text-gray-800 hover:text-blue-500">Feedback</button>
            <button className="bg-green-500 text-white px-4 py-2 rounded-md">
              Run Report
            </button>
            <div className="relative">
              <button
                className="bg-green-500 text-white px-4 py-2 rounded-l-md"
                onClick={() => setShowNewAccountModal(true)}
              >
                New
              </button>
              <button
                onClick={() => setShowDropdown(!showDropdown)}
                className="bg-green-500 text-white px-2 rounded-r-md"
              >
                ▼
              </button>
              {showDropdown && (
                <div className="absolute right-0 bg-white border shadow-lg mt-1 z-10">
                  <ul>
                    <li
                      onClick={() => {
                        setShowImportModal(true);
                        setShowDropdown(false);
                      }}
                      className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                    >
                      Import
                    </li>
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="p-4">
          <table className="table-auto w-full text-left border-collapse">
            <thead className="bg-gray-200">
              <tr>
                <th className="px-4 py-2">NAME</th>
                <th className="px-4 py-2">ACCOUNT TYPE</th>
                <th className="px-4 py-2">DETAIL TYPE</th>
                <th className="px-4 py-2">POMMALA SERVICE BALANCE</th>
                <th className="px-4 py-2">BANK BALANCE</th>
              </tr>
            </thead>
            <tbody>
              {currentData.map((item, index) => (
                <tr key={index} className="border-t">
                  <td className="px-4 py-2">{item.name}</td>
                  <td className="px-4 py-2">{item.accountType}</td>
                  <td className="px-4 py-2">{item.detailType}</td>
                  <td className="px-4 py-2">{item.polmmalaServiceBalance}</td>
                  <td className="px-4 py-2">{item.bankBalance}</td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Pagination */}
          <div className="mt-4 flex justify-between items-center">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(currentPage - 1)}
              className={`px-4 py-2 rounded-md ${
                currentPage === 1
                  ? "bg-gray-300 cursor-not-allowed"
                  : "bg-blue-500 text-white"
              }`}
            >
              Previous
            </button>
            <span>
              Page {currentPage} of {totalPages}
            </span>
            <button
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(currentPage + 1)}
              className={`px-4 py-2 rounded-md ${
                currentPage === totalPages
                  ? "bg-gray-300 cursor-not-allowed"
                  : "bg-blue-500 text-white"
              }`}
            >
              Next
            </button>
          </div>
        </div>
      </div>

      {/* Import Modal */}
      {showImportModal && (
        <div className="fixed inset-0 bg-gray-900 bg-opacity-50 flex justify-center items-center z-20">
          <div className="bg-white rounded-lg shadow-lg w-96 p-6">
            <h2 className="text-lg font-semibold mb-4">Import Data</h2>
            <form onSubmit={handleImport}>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700">
                  File Upload
                </label>
                <input
                  type="file"
                  className="mt-1 block w-full border rounded-md p-2"
                  required
                />
              </div>
              <div className="flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setShowImportModal(false)}
                  className="bg-gray-200 text-gray-800 px-4 py-2 rounded-md"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-blue-500 text-white px-4 py-2 rounded-md"
                >
                  Import
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      {/* Render New Account Modal */}
        {showNewAccountModal && (
          <NewAccountModal
            onClose={() => setShowNewAccountModal(false)}
            onSave={handleSave}
          />
        )}
    </div>
  );
};

export default ChartOfAccounts;
