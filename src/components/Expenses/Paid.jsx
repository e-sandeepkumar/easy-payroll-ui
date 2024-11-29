import React, { useState } from "react";
import FilterModal from "./FilterModal";

const Paid = () => {
  const paidData = [
    { id: 1, vendor: "Norton Lumber and Building Materials", billDate: "10/30/2024", dueDate: "11/29/2024", billAmount: "$103.55" },
    { id: 2, vendor: "Brosnahan Insurance Agency", billDate: "10/26/2024", dueDate: "10/26/2024", billAmount: "$2,000.00" },
    { id: 3, vendor: "Books by Bessie", billDate: "10/19/2024", dueDate: "11/03/2024", billAmount: "$75.00" },
    { id: 4, vendor: "Tim Philip Masonry", billDate: "10/18/2024", dueDate: "10/18/2024", billAmount: "$666.00" },
    { id: 5, vendor: "PG&E", billDate: "10/17/2024", dueDate: "11/16/2024", billAmount: "$114.09" },
    { id: 6, vendor: "Hall Properties", billDate: "10/17/2024", dueDate: "11/16/2024", billAmount: "$900.00" },
    { id: 7, vendor: "Cal Telephone", billDate: "10/17/2024", dueDate: "11/16/2024", billAmount: "$74.36" },
    { id: 8, vendor: "Hicks Hardware", billDate: "09/26/2024", dueDate: "09/26/2024", billAmount: "$250.00" },
    { id: 9, vendor: "Cal Telephone", billDate: "09/17/2024", dueDate: "09/17/2024", billAmount: "$56.50" },
    { id: 10, vendor: "Robertson & Associates", billDate: "07/01/2024", dueDate: "07/31/2024", billAmount: "$300.00" },
  ];

  const [currentPage, setCurrentPage] = useState(1);
  const [showFilter, setShowFilter] = useState(false);
  const itemsPerPage = 5;

  const totalPages = Math.ceil(paidData.length / itemsPerPage);
  const currentData = paidData.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  return (
    <div className="relative">
      {/* Filters Button */}
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-4">
          <button
            onClick={() => setShowFilter(!showFilter)}
            className="px-4 py-2 border border-green-500 text-green-500 rounded-md"
          >
            Filters <span>▼</span>
          </button>
          <div className="text-gray-500">Bill date: Last 12 months</div>
        </div>
      </div>

      {/* Filter Modal */}
      <FilterModal isVisible={showFilter} onClose={() => setShowFilter(false)} />

      {/* Table */}
      <div className="bg-white shadow-md rounded-lg">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="bg-gray-100 border-b">
              <th className="p-4 text-left">Vendor</th>
              <th className="p-4 text-left">Bill Date</th>
              <th className="p-4 text-left">Due Date</th>
              <th className="p-4 text-left">Bill Amount</th>
              <th className="p-4 text-left">Action</th>
            </tr>
          </thead>
          <tbody>
            {currentData.map((bill) => (
              <tr key={bill.id} className="border-b">
                <td className="p-4">{bill.vendor}</td>
                <td className="p-4">{bill.billDate}</td>
                <td className="p-4">{bill.dueDate}</td>
                <td className="p-4">{bill.billAmount}</td>
                <td className="p-4">
                  <button className="px-4 py-2 text-green-500 font-bold">
                    Show payments <span>▼</span>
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
          {Math.min(currentPage * itemsPerPage, paidData.length)} of{" "}
          {paidData.length}
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className="px-4 py-2 rounded-md bg-gray-200 hover:bg-gray-300 disabled:bg-gray-300 disabled:text-gray-500"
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
                  : "bg-gray-200 hover:bg-gray-300"
              }`}
            >
              {index + 1}
            </button>
          ))}
          <button
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="px-4 py-2 rounded-md bg-gray-200 hover:bg-gray-300 disabled:bg-gray-300 disabled:text-gray-500"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default Paid;
