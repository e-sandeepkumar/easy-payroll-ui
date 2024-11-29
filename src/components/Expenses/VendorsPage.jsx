import React, { useState } from "react";

function VendorsPage() {
  const stats = [
    { label: "Unbilled Last 365 Days", value: 125, color: "bg-blue-500" },
    { label: "Unpaid Last 365 Days", value: 847, color: "bg-orange-500" },
    { label: "Open Bills", value: 1602, color: "bg-gray-500" },
    { label: "Paid Last 30 Days", value: 3887, color: "bg-green-500" },
  ];

  const vendorsData = [
    { vendor: "Bob's Burger Joint", company: "", phone: "", email: "", balance: "$0.00", action: "Create bill" },
    { vendor: "Books by Bessie", company: "Books by Bessie", phone: "(650) 555-7745", email: "Books@Intuit.com", balance: "$0.00", action: "Create bill" },
    { vendor: "Brosnahan Insurance", company: "Brosnahan Insurance Agency", phone: "(650) 555-9912", email: "", balance: "$241.23", action: "Schedule payments" },
    { vendor: "Cal Telephone", company: "", phone: "(650) 555-1616", email: "", balance: "$0.00", action: "Create bill" },
  ];

  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [isProgressBarVisible, setIsProgressBarVisible] = useState(true);
  const [dropdown, setDropdown] = useState(""); // State to manage dropdown visibility
  const rowsPerPage = 4;

  // Filter vendors based on search term
  const filteredVendors = vendorsData.filter((vendor) =>
    vendor.vendor.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Pagination logic
  const totalPages = Math.ceil(filteredVendors.length / rowsPerPage);
  const displayedVendors = filteredVendors.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage
  );

  // Dropdown toggling
  const toggleDropdown = (menu) => {
    setDropdown(dropdown === menu ? "" : menu);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="flex justify-between items-center py-4 px-8 bg-gray-100 border-b relative">
        <h1 className="text-xl font-bold">Vendors</h1>
        <div className="flex gap-4">
          {/* Prepare 1099s Dropdown */}
          <div className="relative">
            <button
              className="bg-green-600 text-white px-4 py-2 rounded"
              onClick={() => toggleDropdown("prepare")}
            >
              Prepare 1099s
            </button>
            {dropdown === "prepare" && (
              <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-300 rounded shadow-lg z-50">
                <ul>
                  <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">Pay Bills</li>
                  <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">Orders Checks</li>
                </ul>
              </div>
            )}
          </div>

          {/* New Vendor Dropdown */}
          <div className="relative">
            <button
              className="bg-blue-600 text-white px-4 py-2 rounded"
              onClick={() => toggleDropdown("newVendor")}
            >
              New Vendor
            </button>
            {dropdown === "newVendor" && (
              <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-300 rounded shadow-lg z-50">
                <ul>
                  <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">Import Vendors</li>
                  <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">Multiple Vendors</li>
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Continuous Progress Bar with Minimize/Maximize */}
      <div className="relative p-4 bg-gray-100">
        <div className="flex justify-end">
          <button
            className="text-gray-600 hover:text-gray-800 focus:outline-none"
            onClick={() => setIsProgressBarVisible(!isProgressBarVisible)}
          >
            {isProgressBarVisible ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 15l7-7 7 7" />
              </svg>
            )}
          </button>
        </div>
        {isProgressBarVisible && (
          <div className="mt-4">
            <div className="relative w-full h-4 bg-gray-300 rounded overflow-hidden">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className={`absolute h-4 rounded ${stat.color}`}
                  style={{
                    left: `${stats.slice(0, index).reduce((sum, s) => sum + s.value, 0) / 5000 * 100}%`,
                    width: `${(stat.value / 5000) * 100}%`,
                  }}
                ></div>
              ))}
            </div>
            <div className="flex justify-between mt-2 text-sm">
              {stats.map((stat, index) => (
                <span key={index}>{stat.label}</span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Search Filter */}
      <div className="p-4">
        <input
          type="text"
          placeholder="Search vendors..."
          className="w-full p-2 border border-gray-300 rounded"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Vendor Table */}
      <div className="p-4">
        <div className="overflow-x-auto">
          <table className="table-auto w-full border-collapse border border-gray-300">
            <thead className="bg-gray-200">
              <tr>
                <th className="border border-gray-300 px-4 py-2">
                  <input type="checkbox" />
                </th>
                <th className="border border-gray-300 px-4 py-2 text-left">Vendor</th>
                <th className="border border-gray-300 px-4 py-2 text-left">Company Name</th>
                <th className="border border-gray-300 px-4 py-2 text-left">Phone</th>
                <th className="border border-gray-300 px-4 py-2 text-left">Email</th>
                <th className="border border-gray-300 px-4 py-2 text-left">Open Balance</th>
                <th className="border border-gray-300 px-4 py-2 text-left">Action</th>
              </tr>
            </thead>
            <tbody>
              {displayedVendors.map((vendor, index) => (
                <tr key={index} className="hover:bg-gray-100">
                  <td className="border border-gray-300 px-4 py-2">
                    <input type="checkbox" />
                  </td>
                  <td className="border border-gray-300 px-4 py-2">{vendor.vendor}</td>
                  <td className="border border-gray-300 px-4 py-2">{vendor.company}</td>
                  <td className="border border-gray-300 px-4 py-2">{vendor.phone}</td>
                  <td className="border border-gray-300 px-4 py-2">{vendor.email}</td>
                  <td className="border border-gray-300 px-4 py-2">{vendor.balance}</td>
                  <td className="border border-gray-300 px-4 py-2 text-blue-600">
                    {vendor.action}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination */}
      <div className="p-4 flex justify-between">
        <button
          className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
          disabled={currentPage === 1}
          onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
        >
          Previous
        </button>
        <span className="px-4 py-2">Page {currentPage} of {totalPages}</span>
        <button
          className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
        >
          Next
        </button>
      </div>
    </div>
  );
}


export default VendorsPage;
