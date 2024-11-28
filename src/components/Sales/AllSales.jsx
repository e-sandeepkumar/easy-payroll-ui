import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import SalesInvoiceForm from "./SalesInvoiceForm";

// Sample data for transactions
const data = [
  { date: "10/31/24", type: "Invoice", no: "1037", customer: "Sonnenschein Family Store", memo: "", amount: 362.07, status: "Due in 4 days", action: "Edit" },
  { date: "10/31/24", type: "Invoice", no: "1036", customer: "Freeman Sporting Goods:0969 Ocean View Road", memo: "", amount: 477.5, status: "Due in 4 days", action: "Edit" },
  { date: "10/31/24", type: "Payment", no: "-", customer: "Freeman Sporting Goods:0969 Ocean View Road", memo: "", amount: -387.0, status: "Closed", action: "View/Edit" },
  { date: "10/31/24", type: "Sales Receipt", no: "-", customer: "Cool Cars", memo: "", amount: 1475.52, status: "Closed", action: "View/Edit" },
];

const AllSales = () => {
  const [filters, setFilters] = useState({
    type: "All transactions",
    date: "Last 12 months",
    customer: "",
  });

  const [isDropdownOpen, setDropdownOpen] = useState(false);
  const navigate = useNavigate();

  // Calculate summary values
  const summary = data.reduce(
    (acc, item) => {
      if (filters.type !== "All transactions" && item.type !== filters.type) return acc;

      acc.total += item.amount;
      if (item.status.includes("Due")) acc.overdue += item.amount;
      if (item.status.includes("Closed")) acc.recentlyPaid += item.amount;
      if (item.type === "Invoice") acc.unbilledIncome += item.amount;

      return acc;
    },
    { total: 0, overdue: 0, unbilledIncome: 0, recentlyPaid: 0 }
  );

  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const handleDropdownClick = (option) => {
  setDropdownOpen(false);
  switch (option) {
    case "Invoice":
        navigate(`/popup/${option}`);
        break;
    case "Import invoices":
      alert("Import invoices functionality clicked!");
      break;
    case "Payment":
      alert("Payment functionality clicked!");
      break;
    case "Estimate":
      alert("Estimate functionality clicked!");
      break;
    default:
      console.log(`Unknown action for ${option}`);
  }
};

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-xl font-bold">Sales Transactions</h1>

      {/* Dynamic Summary Section with Dropdown */}
      <div className="flex items-center space-x-4">
        <div className="flex flex-1 space-x-2 items-center">
          {[
            { label: "Total", value: summary.total, color: "bg-blue-500" },
            { label: "Unbilled Income", value: summary.unbilledIncome, color: "bg-purple-500" },
            { label: "Overdue Invoices", value: summary.overdue, color: "bg-orange-500" },
            { label: "Recently Paid", value: summary.recentlyPaid, color: "bg-green-500" },
          ].map((section, index) => (
            <div
              key={index}
              className={`flex-1 h-10 rounded flex items-center justify-center text-white font-bold ${section.color}`}
              style={{ width: `${(section.value / summary.total) * 100 || 25}%` }}
            >
              <div className="flex flex-col items-center">
                <span>{section.label}</span>
                <span>${section.value.toFixed(2)}</span>
              </div>
            </div>
          ))}
        </div>

        {/* New Transaction Dropdown */}
        <div className="relative">
          <button
            onClick={() => setDropdownOpen(!isDropdownOpen)}
            className="bg-green-600 text-white px-4 py-2 rounded flex items-center space-x-2"
          >
            <span>New transaction</span>
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7"></path>
            </svg>
          </button>

          {isDropdownOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-300 rounded shadow-lg z-10">
              <ul>
                {[
                  "Invoice",
                  "Import invoices",
                  "Payment",
                  "Estimate",
                  "Payment Link",
                  "Sales Receipt",
                  "Credit Memo",
                  "Refund Receipt",
                  "Delayed Credit",
                  "Delayed Charge",
                  "Time Activity",
                ].map((option, index) => (
                  <li
                    key={index}
                    className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                    onClick={() => {
                        handleDropdownClick(option)
                        console.log(`Selected: ${option}`);
                    }}
                  >
                    {option}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      {/* Filters */}
      <div className="flex space-x-4">
        <select
          name="type"
          value={filters.type}
          onChange={handleFilterChange}
          className="border border-gray-300 p-2 rounded"
        >
          <option>All transactions</option>
          <option>Invoices</option>
          <option>Estimates</option>
          <option>Change orders</option>
          <option>Credit memos</option>
          <option>Sales Receipts</option>
          <option>Money received</option>
          <option>Recently Paid</option>
        </select>
        <select
          name="date"
          value={filters.date}
          onChange={handleFilterChange}
          className="border border-gray-300 p-2 rounded"
        >
          <option>Last 12 months</option>
          <option>Last 6 months</option>
          <option>Last 3 months</option>
        </select>
        <input
          name="customer"
          value={filters.customer}
          onChange={(e) => setFilters({ ...filters, customer: e.target.value })}
          placeholder="Search by customer"
          className="border border-gray-300 p-2 rounded flex-grow"
        />
      </div>

      {/* Table */}
      <table className="w-full border-collapse border border-gray-300">
        <thead>
          <tr className="bg-gray-100">
            <th className="border border-gray-300 p-2">Date</th>
            <th className="border border-gray-300 p-2">Type</th>
            <th className="border border-gray-300 p-2">No.</th>
            <th className="border border-gray-300 p-2">Customer</th>
            <th className="border border-gray-300 p-2">Memo</th>
            <th className="border border-gray-300 p-2">Amount</th>
            <th className="border border-gray-300 p-2">Status</th>
            <th className="border border-gray-300 p-2">Action</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item, index) => (
            <tr key={index} className="text-center">
              <td className="border border-gray-300 p-2">{item.date}</td>
              <td className="border border-gray-300 p-2">{item.type}</td>
              <td className="border border-gray-300 p-2">{item.no}</td>
              <td className="border border-gray-300 p-2">{item.customer}</td>
              <td className="border border-gray-300 p-2">{item.memo}</td>
              <td className="border border-gray-300 p-2">${item.amount.toFixed(2)}</td>
              <td className="border border-gray-300 p-2">{item.status}</td>
              <td className="border border-gray-300 p-2">{item.action}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AllSales;
