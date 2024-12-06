import React, { useState } from 'react';

const CustomReport = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const reportsPerPage = 5;

  // Dummy Data for Reports
  const reports = [
    { name: 'Sales Report', createdBy: 'John Doe', lastModifiedBy: 'Jane Smith', dateRange: '01/01/2023 - 12/31/2023', access: 'Public', email: 'john@example.com' },
    { name: 'Expense Report', createdBy: 'Alice Brown', lastModifiedBy: 'Bob White', dateRange: '01/01/2023 - 06/30/2023', access: 'Private', email: 'alice@example.com' },
    { name: 'Inventory Report', createdBy: 'Charlie Green', lastModifiedBy: 'David Black', dateRange: '07/01/2023 - 12/31/2023', access: 'Public', email: 'charlie@example.com' },
    { name: 'Profit Report', createdBy: 'Eve Johnson', lastModifiedBy: 'Frank Brown', dateRange: '01/01/2023 - 12/31/2023', access: 'Private', email: 'eve@example.com' },
    { name: 'Customer Report', createdBy: 'Grace King', lastModifiedBy: 'Henry Ford', dateRange: '01/01/2023 - 12/31/2023', access: 'Public', email: 'grace@example.com' },
    { name: 'Supplier Report', createdBy: 'Ivy Clark', lastModifiedBy: 'Jack Ryan', dateRange: '01/01/2023 - 12/31/2023', access: 'Private', email: 'ivy@example.com' },
    { name: 'Employee Report', createdBy: 'Kelly Adams', lastModifiedBy: 'Leo Nash', dateRange: '01/01/2023 - 12/31/2023', access: 'Public', email: 'kelly@example.com' },
  ];

  // Filtered Reports
  const filteredReports = reports.filter((report) =>
    report.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Pagination Logic
  const indexOfLastReport = currentPage * reportsPerPage;
  const indexOfFirstReport = indexOfLastReport - reportsPerPage;
  const currentReports = filteredReports.slice(indexOfFirstReport, indexOfLastReport);
  const totalPages = Math.ceil(filteredReports.length / reportsPerPage);

  // Handle Pagination Clicks
  const handleNextPage = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  const handlePreviousPage = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  const handleFirstPage = () => {
    setCurrentPage(1);
  };

  const handleLastPage = () => {
    setCurrentPage(totalPages);
  };

  return (
    <div className="max-w-7xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Custom Reports</h1>

      {/* Search Input */}
      <div className="flex items-center justify-between mb-4">
        <input
          type="text"
          placeholder="Find report by name"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="border border-gray-300 rounded px-4 py-2 text-sm w-1/3 focus:outline-none focus:ring focus:ring-green-300"
        />
      </div>

      {/* Table */}
      <table className="min-w-full bg-white border-collapse border border-gray-200">
        <thead>
          <tr>
            <th className="border border-gray-200 px-4 py-2 text-left text-sm font-medium text-gray-600">Report name</th>
            <th className="border border-gray-200 px-4 py-2 text-left text-sm font-medium text-gray-600">Created by</th>
            <th className="border border-gray-200 px-4 py-2 text-left text-sm font-medium text-gray-600">Last Modified By</th>
            <th className="border border-gray-200 px-4 py-2 text-left text-sm font-medium text-gray-600">Date range</th>
            <th className="border border-gray-200 px-4 py-2 text-left text-sm font-medium text-gray-600">Access</th>
            <th className="border border-gray-200 px-4 py-2 text-left text-sm font-medium text-gray-600">Email</th>
            <th className="border border-gray-200 px-4 py-2 text-left text-sm font-medium text-gray-600">Action</th>
          </tr>
        </thead>
        <tbody>
          {currentReports.length > 0 ? (
            currentReports.map((report, index) => (
              <tr key={index}>
                <td className="border border-gray-200 px-4 py-2 text-sm text-gray-700">{report.name}</td>
                <td className="border border-gray-200 px-4 py-2 text-sm text-gray-700">{report.createdBy}</td>
                <td className="border border-gray-200 px-4 py-2 text-sm text-gray-700">{report.lastModifiedBy}</td>
                <td className="border border-gray-200 px-4 py-2 text-sm text-gray-700">{report.dateRange}</td>
                <td className="border border-gray-200 px-4 py-2 text-sm text-gray-700">{report.access}</td>
                <td className="border border-gray-200 px-4 py-2 text-sm text-gray-700">{report.email}</td>
                <td className="border border-gray-200 px-4 py-2 text-sm text-gray-700">-</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="7" className="border border-gray-200 px-4 py-2 text-sm text-gray-700 text-center">
                No reports found.
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {/* Pagination */}
      <div className="flex items-center justify-between mt-4">
        <div className="text-sm text-gray-600">
          Showing {indexOfFirstReport + 1} to {Math.min(indexOfLastReport, filteredReports.length)} of {filteredReports.length} reports
        </div>
        <div className="flex items-center space-x-2">
          <button
            onClick={handleFirstPage}
            disabled={currentPage === 1}
            className={`px-4 py-2 rounded border ${currentPage === 1 ? 'bg-gray-200 text-gray-500' : 'bg-white text-gray-700 hover:bg-gray-100'}`}
          >
            First
          </button>
          <button
            onClick={handlePreviousPage}
            disabled={currentPage === 1}
            className={`px-4 py-2 rounded border ${currentPage === 1 ? 'bg-gray-200 text-gray-500' : 'bg-white text-gray-700 hover:bg-gray-100'}`}
          >
            Previous
          </button>
          <div className="px-4 py-2 text-sm text-gray-600">
            {currentPage} of {totalPages}
          </div>
          <button
            onClick={handleNextPage}
            disabled={currentPage === totalPages}
            className={`px-4 py-2 rounded border ${currentPage === totalPages ? 'bg-gray-200 text-gray-500' : 'bg-white text-gray-700 hover:bg-gray-100'}`}
          >
            Next
          </button>
          <button
            onClick={handleLastPage}
            disabled={currentPage === totalPages}
            className={`px-4 py-2 rounded border ${currentPage === totalPages ? 'bg-gray-200 text-gray-500' : 'bg-white text-gray-700 hover:bg-gray-100'}`}
          >
            Last
          </button>
        </div>
      </div>
    </div>
  );
};

export default CustomReport;
