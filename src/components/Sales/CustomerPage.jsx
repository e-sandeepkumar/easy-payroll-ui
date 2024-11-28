import React, { useState } from "react";

const CustomerPage = () => {
  const customersData = [
    { name: "Amy's Bird Sanctuary", company: "Amy's Bird Sanctuary", phone: "(650) 555-3311", balance: 239.0, action: "Receive payment" },
    { name: "Bill's Windsurf Shop", company: "Bill's Windsurf Shop", phone: "(415) 444-6538", balance: 85.0, action: "Receive payment" },
    { name: "Cool Cars", company: "Cool Cars", phone: "(415) 555-9933", balance: 0.0, action: "Create invoice" },
    { name: "Diego Rodriguez", company: "Diego Rodriguez", phone: "(650) 555-4477", balance: 0.0, action: "Create invoice" },
    { name: "Smith's Bakery", company: "Smith's Bakery", phone: "(650) 555-2211", balance: 500.0, action: "Receive payment" },
    // Add more dummy data as needed
  ];

  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const resultsPerPage = 5;

  // Calculate the total open balance
  const totalOpenBalance = customersData.reduce((sum, customer) => sum + customer.balance, 0);

  // Filter customers based on the search query
  const filteredCustomers = customersData.filter((customer) =>
    customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    customer.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
    customer.phone.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Paginate results
  const indexOfLastResult = currentPage * resultsPerPage;
  const indexOfFirstResult = indexOfLastResult - resultsPerPage;
  const currentResults = filteredCustomers.slice(indexOfFirstResult, indexOfLastResult);

  const totalPages = Math.ceil(filteredCustomers.length / resultsPerPage);

  const handleSearch = (e) => {
    setSearchQuery(e.target.value);
    setCurrentPage(1); // Reset to the first page on new search
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Customers</h1>
      </div>

      {/* Continuous Progress Bar */}
      <div className="bg-white p-4 shadow rounded-lg mb-6">
        <h2 className="text-lg font-semibold mb-2">Open Balance Progress</h2>
        {/* Row with text values */}
        <div className="flex justify-between text-sm font-bold mb-2">
          {customersData.map((customer, index) => {
            const percentage = (customer.balance / totalOpenBalance) * 100;
            return (
              <div
                key={index}
                className="text-center"
                style={{
                  width: `${percentage}%`,
                  whiteSpace: "nowrap",
                }}
              >
                ${customer.balance.toFixed(2)} ({percentage.toFixed(1)}%)
              </div>
            );
          })}
        </div>
        {/* Progress Bar */}
        <div className="relative w-full bg-gray-200 rounded-full h-4">
          {customersData.map((customer, index) => {
            const percentage = (customer.balance / totalOpenBalance) * 100;
            return (
              <div
                key={index}
                className="h-4 rounded-full absolute"
                style={{
                  width: `${percentage}%`,
                  left: `${customersData
                    .slice(0, index)
                    .reduce((sum, c) => sum + (c.balance / totalOpenBalance) * 100, 0)}%`,
                  backgroundColor: index % 2 === 0 ? "#4caf50" : "#2196f3", // Alternate colors
                }}
              ></div>
            );
          })}
        </div>
      </div>

      {/* Search Bar */}
      <div className="mb-6 flex items-center justify-between">
        <input
          type="text"
          placeholder="Search"
          className="border border-gray-300 rounded-lg px-4 py-2 w-80"
          value={searchQuery}
          onChange={handleSearch}
        />
      </div>

      {/* Customer Table */}
      <div className="bg-white shadow rounded-lg">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-100 text-left">
              <th className="p-4 border-b">NAME</th>
              <th className="p-4 border-b">COMPANY NAME</th>
              <th className="p-4 border-b">PHONE</th>
              <th className="p-4 border-b">OPEN BALANCE</th>
              <th className="p-4 border-b">ACTION</th>
            </tr>
          </thead>
          <tbody>
            {currentResults.length > 0 ? (
              currentResults.map((customer, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="p-4 border-b">{customer.name}</td>
                  <td className="p-4 border-b">{customer.company}</td>
                  <td className="p-4 border-b">{customer.phone}</td>
                  <td className="p-4 border-b">${customer.balance.toFixed(2)}</td>
                  <td className="p-4 border-b text-blue-500 cursor-pointer">
                    {customer.action}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="p-4 text-center text-gray-500">
                  No results found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex justify-end items-center mt-4">
        <button
          className="px-3 py-1 bg-gray-200 text-gray-600 rounded-lg mr-2"
          onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
          disabled={currentPage === 1}
        >
          Previous
        </button>
        <span className="text-gray-600">
          Page {currentPage} of {totalPages}
        </span>
        <button
          className="px-3 py-1 bg-gray-200 text-gray-600 rounded-lg ml-2"
          onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
          disabled={currentPage === totalPages}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default CustomerPage;
