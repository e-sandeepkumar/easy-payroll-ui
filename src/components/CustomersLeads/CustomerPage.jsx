import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import ActionIcons from "./ActionIcons";
import Pagination from "./Pagination";

const CustomerPage = () => {
  const initialCustomers = [
    { name: "Amy's Bird Sanctuary", company: "Amy's Bird Sanctuary", phone: "(650) 555-3311", balance: 239.0, action: "Receive payment" },
    { name: "Bill's Windsurf Shop", company: "Bill's Windsurf Shop", phone: "(415) 444-6538", balance: 85.0, action: "Receive payment" },
    { name: "Cool Cars", company: "Cool Cars", phone: "(415) 555-9933", balance: 0.0, action: "Create invoice" },
    { name: "Diego Rodriguez", company: "", phone: "(650) 555-4477", balance: 0.0, action: "Create invoice" },
    { name: "Dukes Basketball Camp", company: "Dukes Basketball Camp", phone: "(520) 420-5638", balance: 0.0, action: "Create invoice" },
  ];

  const [customers, setCustomers] = useState(initialCustomers);
  const navigate = useNavigate();
  const [visibleColumns, setVisibleColumns] = useState({
    name: true,
    company: true,
    phone: true,
    balance: true,
    action: true,
  });
  const [showSettings, setShowSettings] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;
  const totalPages = Math.ceil(customers.length / itemsPerPage);

  const displayedCustomers = customers.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handlePageChange = (pageNumber) => {
    if (pageNumber > 0 && pageNumber <= totalPages) {
      setCurrentPage(pageNumber);
    }
  };

  const toggleColumn = (column) => {
    setVisibleColumns((prev) => ({
      ...prev,
      [column]: !prev[column],
    }));
  };

  const handlePrint = () => {
    window.print();
  };

  const handleSave = () => {
    const csvContent = [
      "Name,Company Name,Phone,Open Balance,Action",
      ...displayedCustomers.map((customer) =>
        [
          customer.name,
          customer.company || "-",
          customer.phone,
          `$${customer.balance.toFixed(2)}`,
          customer.action,
        ].join(",")
      ),
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "customers.csv";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Close dropdown when clicking outside
    useEffect(() => {
      const handleOutsideClick = (event) => {
        if (settingsRef.current && !settingsRef.current.contains(event.target)) {
          setShowSettings(false);
        }
      };

      if (showSettings) {
        document.addEventListener("mousedown", handleOutsideClick);
      } else {
        document.removeEventListener("mousedown", handleOutsideClick);
      }

      return () => {
        document.removeEventListener("mousedown", handleOutsideClick);
      };
    }, [showSettings]);

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      {/* Header Section */}
      <div className="mb-6">
          <div className="flex justify-between items-center mb-4">
            <h1 className="text-2xl font-bold">Customers</h1>
            <div className="flex gap-2">
              <button className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300">
                Customer Types
              </button>
              <button className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
                onClick={() => navigate("/new-customer")}
              >
                New Customer
              </button>
            </div>
          </div>

          {/* Continuous Progress Bar */}
          <div className="flex h-8 rounded-lg overflow-hidden mb-6">
            <div className="flex-1 bg-blue-500 text-white text-center text-sm flex items-center justify-center">
              0 estimates
            </div>
            <div className="flex-1 bg-purple-500 text-white text-center text-sm flex items-center justify-center">
              $750 unbilled income
            </div>
            <div className="flex-1 bg-orange-500 text-white text-center text-sm flex items-center justify-center">
              $1,526 overdue invoices
            </div>
            <div className="flex-1 bg-gray-500 text-white text-center text-sm flex items-center justify-center">
              $5,282 open invoices
            </div>
            <div className="flex-1 bg-green-500 text-white text-center text-sm flex items-center justify-center">
              $2,916 recently paid
            </div>
          </div>

          <ActionIcons
            onPrint={handlePrint}
            onSave={handleSave}
            onSettings={() => setShowSettings(!showSettings)}
          />
       </div>

      {/* Settings Dropdown */}
      {showSettings && (
        <div className="absolute right-6 top-24 bg-white border shadow-lg rounded-lg p-4 z-10">
          <h3 className="text-lg font-semibold mb-2">Select Columns</h3>
          {Object.keys(visibleColumns).map((column) => (
            <div key={column} className="flex items-center gap-2 mb-1">
              <input
                type="checkbox"
                checked={visibleColumns[column]}
                onChange={() => toggleColumn(column)}
              />
              <label className="capitalize">{column}</label>
            </div>
          ))}
        </div>
      )}

      {/* Table */}
      <div className="bg-white shadow-md rounded-lg p-4">
        <table className="w-full table-auto border-collapse border border-gray-200">
          <thead>
            <tr className="bg-gray-100">
              {visibleColumns.name && <th className="p-2 border border-gray-300 text-left">Name</th>}
              {visibleColumns.company && <th className="p-2 border border-gray-300 text-left">Company Name</th>}
              {visibleColumns.phone && <th className="p-2 border border-gray-300 text-left">Phone</th>}
              {visibleColumns.balance && <th className="p-2 border border-gray-300 text-left">Open Balance</th>}
              {visibleColumns.action && <th className="p-2 border border-gray-300 text-left">Action</th>}
            </tr>
          </thead>
          <tbody>
            {displayedCustomers.map((customer, index) => (
              <tr key={index} className="hover:bg-gray-50">
                {visibleColumns.name && <td className="p-2 border border-gray-300">{customer.name}</td>}
                {visibleColumns.company && <td className="p-2 border border-gray-300">{customer.company || "-"}</td>}
                {visibleColumns.phone && <td className="p-2 border border-gray-300">{customer.phone}</td>}
                {visibleColumns.balance && <td className="p-2 border border-gray-300">${customer.balance.toFixed(2)}</td>}
                {visibleColumns.action && (
                  <td className="p-2 border border-gray-300">
                    <button className="text-blue-500">{customer.action}</button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>

        {/* Pagination */}
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />
      </div>
    </div>
  );
};

export default CustomerPage;
