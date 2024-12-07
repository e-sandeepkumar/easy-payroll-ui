import React, { useState } from "react";

const PaymentPage = () => {
  // Initial payment data
  const paymentsData = [
    { id: 1, date: "2024-11-07", type: "Bill payment", paymentMethod: "Check", amount: 2000 },
    { id: 2, date: "2024-10-05", type: "Check", paymentMethod: "Direct deposit", amount: 500 },
    { id: 3, date: "2024-09-15", type: "Expense", paymentMethod: "Others", amount: 300 },
    { id: 4, date: "2024-08-20", type: "Bill payment", paymentMethod: "Check", amount: 1200 },
    { id: 5, date: "2024-07-11", type: "Check", paymentMethod: "Direct deposit", amount: 800 },
    { id: 6, date: "2024-06-15", type: "Expense", paymentMethod: "Check", amount: 400 },
  ];

  // State for filters
  const [filters, setFilters] = useState({
    date: "All",
    type: "All",
    paymentMethod: "All",
  });

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 3;

  // Filtered payments
  const filteredPayments = paymentsData.filter((payment) => {
    const matchesDate =
      filters.date === "All" ||
      (filters.date === "This month" && new Date(payment.date) >= new Date("2024-11-01")) ||
      (filters.date === "Last 3 months" &&
        new Date(payment.date) >= new Date("2024-08-01")) ||
      (filters.date === "Last 12 months" &&
        new Date(payment.date) >= new Date("2023-11-01")) ||
      (filters.date === "Year to date" && new Date(payment.date).getFullYear() === 2024);

    const matchesType = filters.type === "All" || payment.type === filters.type;

    const matchesPaymentMethod =
      filters.paymentMethod === "All" || payment.paymentMethod === filters.paymentMethod;

    return matchesDate && matchesType && matchesPaymentMethod;
  });

  const totalPages = Math.ceil(filteredPayments.length / itemsPerPage);
  const paginatedPayments = filteredPayments.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Handle filter changes
  const handleFilterChange = (key, value) => {
    setFilters({ ...filters, [key]: value });
    setCurrentPage(1); // Reset to first page on filter change
  };

  // Render pagination
  const renderPagination = () => {
    const pages = [];
    for (let i = 1; i <= totalPages; i++) {
      pages.push(
        <button
          key={i}
          className={`px-3 py-1 border rounded ${
            currentPage === i ? "bg-green-600 text-white" : "hover:bg-gray-100"
          }`}
          onClick={() => setCurrentPage(i)}
        >
          {i}
        </button>
      );
    }

    return (
      <div className="flex gap-2">
        <button
          className={`px-4 py-2 border rounded ${
            currentPage === 1 ? "text-gray-400" : "hover:bg-gray-100"
          }`}
          disabled={currentPage === 1}
          onClick={() => setCurrentPage((prev) => prev - 1)}
        >
          Prev
        </button>
        {pages}
        <button
          className={`px-4 py-2 border rounded ${
            currentPage === totalPages ? "text-gray-400" : "hover:bg-gray-100"
          }`}
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage((prev) => prev + 1)}
        >
          Next
        </button>
      </div>
    );
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-2xl font-bold mb-6">Payments</h1>

      {/* Filter Dropdowns */}
      <div className="flex gap-4 mb-6">
        <select
          className="border border-gray-300 rounded px-4 py-2"
          value={filters.date}
          onChange={(e) => handleFilterChange("date", e.target.value)}
        >
          <option value="All">Date: All</option>
          <option value="This month">This month</option>
          <option value="Last 3 months">Last 3 months</option>
          <option value="Last 12 months">Last 12 months</option>
          <option value="Year to date">Year to date</option>
        </select>

        <select
          className="border border-gray-300 rounded px-4 py-2"
          value={filters.type}
          onChange={(e) => handleFilterChange("type", e.target.value)}
        >
          <option value="All">Type: All</option>
          <option value="Check">Check</option>
          <option value="Expense">Expense</option>
          <option value="Bill payment">Bill payment</option>
        </select>

        <select
          className="border border-gray-300 rounded px-4 py-2"
          value={filters.paymentMethod}
          onChange={(e) => handleFilterChange("paymentMethod", e.target.value)}
        >
          <option value="All">Payment method: All</option>
          <option value="Check">Check</option>
          <option value="Direct deposit">Direct deposit</option>
          <option value="Others">Others</option>
        </select>
      </div>

      {/* Payments List */}
      <div className="bg-white p-4 shadow rounded mb-4">
        {paginatedPayments.length > 0 ? (
          paginatedPayments.map((payment) => (
            <div key={payment.id} className="flex justify-between items-center border-b last:border-0 py-2">
              <div className="w-1/4">{payment.date}</div>
              <div className="w-1/4">{payment.type}</div>
              <div className="w-1/4">{payment.paymentMethod}</div>
              <div className="w-1/4 text-right font-bold">${payment.amount.toFixed(2)}</div>
            </div>
          ))
        ) : (
          <p className="text-center text-gray-500">No payments found.</p>
        )}
      </div>

      {/* Pagination */}
      <div className="flex justify-center mt-4">{renderPagination()}</div>
    </div>
  );
};

export default PaymentPage;
