import React, { useState } from "react";

const BudgetDetails = () => {
  // State to track expanded sections
  const [expandedSections, setExpandedSections] = useState({
    income: true,
    landscaping: true,
    labor: true,
  });

  // Function to toggle sections
  const toggleSection = (section) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      {/* Toolbar */}
      <div className="bg-white shadow-md p-4 rounded-md flex flex-col lg:flex-row justify-between items-center mb-6">
        <div className="flex items-center space-x-4">
          <div className="flex flex-col">
            <label className="font-medium">Period</label>
            <select className="form-select w-48 border-gray-300 rounded-md">
              <option>FY 2024 (Jan 2024 - Dec 2024)</option>
              <option>FY 2023 (Jan 2023 - Dec 2023)</option>
            </select>
          </div>

          <div className="flex flex-col">
            <label className="font-medium">Reference data</label>
            <select className="form-select w-48 border-gray-300 rounded-md">
              <option>Actuals 2024 (YTD)</option>
              <option>Actuals 2023 (YTD)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white shadow-md rounded-md overflow-auto">
        <table className="min-w-full table-auto">
          <thead className="bg-gray-200">
            <tr>
              <th className="p-4 text-left font-medium">Accounts</th>
              <th className="p-4 text-left font-medium">Actuals 2024 (YTD)</th>
              <th className="p-4 text-left font-medium">Budget totals</th>
              {/* Dynamic Columns for Months */}
              {Array.from({ length: 12 }, (_, i) => (
                <th key={i} className="p-4 text-left font-medium">
                  {new Date(0, i).toLocaleString("en-US", { month: "short" })}{" "}
                  2024
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {/* Income Section */}
            <tr>
              <td className="p-4 font-bold cursor-pointer" onClick={() => toggleSection("income")}>
                {expandedSections.income ? "▼" : "►"} Income
              </td>
              <td className="p-4">0.00</td>
              <td className="p-4"></td>
              {Array.from({ length: 12 }, (_, i) => (
                <td key={i} className="p-4"></td>
              ))}
            </tr>
            {expandedSections.income && (
              <>
                <tr className="border-b">
                  <td className="p-4 pl-8">Billable Expense Income</td>
                  <td className="p-4">0.00</td>
                  <td className="p-4">
                    <input
                      type="text"
                      className="border rounded-md w-full px-2 py-1"
                      placeholder="0.00"
                    />
                  </td>
                  {Array.from({ length: 12 }, (_, i) => (
                    <td key={i} className="p-4">
                      <input
                        type="text"
                        className="border rounded-md w-full px-2 py-1"
                        placeholder="0.00"
                      />
                    </td>
                  ))}
                </tr>
                <tr className="border-b">
                  <td className="p-4 pl-8">Design Income</td>
                  <td className="p-4">2,250.00</td>
                  <td className="p-4">
                    <input
                      type="text"
                      className="border rounded-md w-full px-2 py-1"
                      placeholder="0.00"
                    />
                  </td>
                  {Array.from({ length: 12 }, (_, i) => (
                    <td key={i} className="p-4">
                      <input
                        type="text"
                        className="border rounded-md w-full px-2 py-1"
                        placeholder="0.00"
                      />
                    </td>
                  ))}
                </tr>
                {/* Income Total */}
                <tr className="bg-gray-100 font-bold">
                  <td className="p-4">Total Income</td>
                  <td className="p-4">2,250.00</td>
                  <td className="p-4"></td>
                  {Array.from({ length: 12 }, (_, i) => (
                    <td key={i} className="p-4"></td>
                  ))}
                </tr>
              </>
            )}

            {/* Landscaping Section */}
            <tr>
              <td className="p-4 font-bold cursor-pointer" onClick={() => toggleSection("landscaping")}>
                {expandedSections.landscaping ? "▼" : "►"} Landscaping Services
              </td>
              <td className="p-4">1,477.50</td>
              <td className="p-4"></td>
              {Array.from({ length: 12 }, (_, i) => (
                <td key={i} className="p-4"></td>
              ))}
            </tr>
            {expandedSections.landscaping && (
              <>
                <tr className="border-b">
                  <td className="p-4 pl-8">Fountains and Gardens</td>
                  <td className="p-4">2,246.50</td>
                  <td className="p-4">
                    <input
                      type="text"
                      className="border rounded-md w-full px-2 py-1"
                      placeholder="0.00"
                    />
                  </td>
                  {Array.from({ length: 12 }, (_, i) => (
                    <td key={i} className="p-4">
                      <input
                        type="text"
                        className="border rounded-md w-full px-2 py-1"
                        placeholder="0.00"
                      />
                    </td>
                  ))}
                </tr>
                {/* Landscaping Total */}
                <tr className="bg-gray-100 font-bold">
                  <td className="p-4">Total Landscaping Services</td>
                  <td className="p-4">2,246.50</td>
                  <td className="p-4"></td>
                  {Array.from({ length: 12 }, (_, i) => (
                    <td key={i} className="p-4"></td>
                  ))}
                </tr>
              </>
            )}

            {/* Overall Total */}
            <tr className="bg-green-100 font-bold">
              <td className="p-4">Overall Total</td>
              <td className="p-4">3,723.00</td>
              <td className="p-4"></td>
              {Array.from({ length: 12 }, (_, i) => (
                <td key={i} className="p-4"></td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default BudgetDetails;
