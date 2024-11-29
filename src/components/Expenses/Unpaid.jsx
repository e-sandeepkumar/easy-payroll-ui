import React, { useState } from "react";

const billsData = [
  { id: 1, vendor: "PG&E", dueDate: "10/18/2024", amount: "$86.44", balance: "$86.44", status: "Overdue", days: "42 days ago" },
  { id: 2, vendor: "Norton Lumber and Building Materials", dueDate: "11/02/2024", amount: "$205.00", balance: "$205.00", status: "Overdue", days: "27 days ago" },
  { id: 3, vendor: "Robertson & Associates", dueDate: "11/02/2024", amount: "$315.00", balance: "$315.00", status: "Overdue", days: "27 days ago" },
  { id: 4, vendor: "Brosnahan Insurance Agency", dueDate: "11/05/2024", amount: "$241.23", balance: "$241.23", status: "Overdue", days: "24 days ago" },
  { id: 5, vendor: "Diego's Road Warrior Bodyshop", dueDate: "11/30/2024", amount: "$755.00", balance: "$755.00", status: "Due soon", days: "Due in 1 day" },
];

const Unpaid = () => {
  const [activeTab, setActiveTab] = useState("Unpaid");
  const [showFilter, setShowFilter] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 3;

  // Pagination logic
  const totalPages = Math.ceil(billsData.length / itemsPerPage);
  const currentData = billsData.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const toggleFilter = () => {
    setShowFilter(!showFilter);
  };

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  return (
    <div className="p-8 bg-gray-100 min-h-screen">

      {/* Filters */}
      <div className="relative mb-4">
        <div className="flex justify-between items-center">
          <button
            onClick={toggleFilter}
            className="px-4 py-2 border border-green-500 text-green-500 rounded-md flex items-center gap-2"
          >
            Filters <span>▼</span>
          </button>
          <div className="text-gray-500">Bill date: Last 12 months</div>
        </div>

        {/* Filter Modal */}
        {showFilter && (
          <div className="absolute bg-white shadow-lg rounded-lg p-6 border w-96 mt-2 z-10">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold">Filters</h3>
              <button onClick={toggleFilter} className="text-gray-500">✕</button>
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700">
                Vendor
              </label>
              <select className="mt-1 block w-full border rounded-md p-2 text-gray-700">
                <option>All</option>
                <option>PG&E</option>
                <option>Norton Lumber and Building Materials</option>
                <option>Robertson & Associates</option>
                <option>Brosnahan Insurance Agency</option>
                <option>Diego's Road Warrior Bodyshop</option>
              </select>
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700">
                Bill Date
              </label>
              <select className="mt-1 block w-full border rounded-md p-2 text-gray-700">
                <option>Last 12 months</option>
                <option>Last 6 months</option>
                <option>Last 3 months</option>
              </select>
            </div>
            <div className="flex gap-4 mb-4">
              <div className="w-1/2">
                <label className="block text-sm font-medium text-gray-700">
                  From
                </label>
                <input
                  type="date"
                  className="mt-1 block w-full border rounded-md p-2 text-gray-700"
                />
              </div>
              <div className="w-1/2">
                <label className="block text-sm font-medium text-gray-700">
                  To
                </label>
                <input
                  type="date"
                  className="mt-1 block w-full border rounded-md p-2 text-gray-700"
                />
              </div>
            </div>
            <div className="flex justify-between">
              <button className="px-4 py-2 border border-gray-300 text-gray-500 rounded-md">
                Reset
              </button>
              <button className="px-4 py-2 bg-green-500 text-white rounded-md">
                Apply
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Table */}
      <div className="bg-white shadow-md rounded-lg">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="bg-gray-100 border-b">
              <th className="p-4 text-left">Vendor</th>
              <th className="p-4 text-left">Due Date</th>
              <th className="p-4 text-left">Bill Amount</th>
              <th className="p-4 text-left">Open Balance</th>
              <th className="p-4 text-left">Status</th>
              <th className="p-4 text-left">Action</th>
            </tr>
          </thead>
          <tbody>
            {currentData.map((bill) => (
              <tr key={bill.id} className="border-b">
                <td className="p-4">{bill.vendor}</td>
                <td className="p-4">{bill.dueDate}</td>
                <td className="p-4">{bill.amount}</td>
                <td className="p-4">{bill.balance}</td>
                <td className="p-4 text-red-500">
                  {bill.status} <span className="text-gray-500">({bill.days})</span>
                </td>
                <td className="p-4">
                  <button className="px-4 py-2 bg-green-500 text-white rounded-md">
                    Schedule Payment
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex justify-between items-center mt-4">
        <div className="text-sm text-gray-500">
          Showing {(currentPage - 1) * itemsPerPage + 1} to{" "}
          {Math.min(currentPage * itemsPerPage, billsData.length)} of{" "}
          {billsData.length}
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className={`px-4 py-2 rounded-md ${
              currentPage === 1
                ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
          >
            Previous
          </button>
          {Array.from({ length: totalPages }, (_, index) => (
            <button
              key={index + 1}
              onClick={() => handlePageChange(index + 1)}
              className={`px-4 py-2 rounded-md ${
                currentPage === index + 1
                  ? "bg-green-500 text-white"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
            >
              {index + 1}
            </button>
          ))}
          <button
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className={`px-4 py-2 rounded-md ${
              currentPage === totalPages
                ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default Unpaid;
