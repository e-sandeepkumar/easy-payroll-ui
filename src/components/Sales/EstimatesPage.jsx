import React, { useState } from 'react';
import { useNavigate } from "react-router-dom";
import EstimateForm from "./EstimateForm";

const EstimatesPage = () => {
  const initialEstimates = [
    { id: 1, date: '10/29/24', no: 1001, customer: 'Sonnenschein Family Store', amount: '$362.07', status: 'Converted' },
    { id: 2, date: '10/28/24', no: 1001, customer: 'Paulsen Medical Supplies', amount: '$1,005.00', status: 'Converted' },
    { id: 3, date: '10/28/24', no: 1001, customer: 'Red Rock Diner', amount: '$70.00', status: 'Pending' },
    { id: 4, date: '10/20/24', no: 1001, customer: 'Geeta Kalapatapu', amount: '$582.50', status: 'Converted' },
  ];

  const [filters, setFilters] = useState({ status: 'All', date: 'Last 12 months' });
  const [selectedIds, setSelectedIds] = useState([]);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const navigate = useNavigate();

  // Filtered estimates based on filters
  const filteredEstimates = initialEstimates.filter((estimate) => {
    const statusMatch = filters.status === 'All' || estimate.status === filters.status;
    const dateMatch = filters.date === 'Last 12 months'; // Simplified for this example
    return statusMatch && dateMatch;
  });

  // Handle filter changes
  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((prevFilters) => ({ ...prevFilters, [name]: value }));
  };

  // Handle checkbox selection
  const handleCheckboxChange = (id) => {
    setSelectedIds((prevSelectedIds) =>
      prevSelectedIds.includes(id)
        ? prevSelectedIds.filter((selectedId) => selectedId !== id)
        : [...prevSelectedIds, id]
    );
  };

  // Handle "Select All" checkbox
  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedIds(filteredEstimates.map((estimate) => estimate.id));
    } else {
      setSelectedIds([]);
    }
  };

  // Handle dropdown action
  const handleAction = (action) => {
    console.log(`${action} action executed for IDs:`, selectedIds);
    setDropdownOpen(false);
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between border-b pb-2 mb-4">
        <div className="relative">
          <button
            className={`px-4 py-2 rounded flex items-center space-x-2 ${
              selectedIds.length > 0
                ? 'bg-green-600 text-white hover:bg-green-700'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
            onClick={() => selectedIds.length > 0 && setDropdownOpen((prev) => !prev)}
            disabled={selectedIds.length === 0}
          >
            Batch actions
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
          {dropdownOpen && (
            <ul className="absolute bg-white border rounded shadow-md mt-2 z-10">
              <li
                className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                onClick={() => handleAction('Send')}
              >
                Send
              </li>
              <li
                className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                onClick={() => handleAction('Print')}
              >
                Print
              </li>
              <li
                className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                onClick={() => handleAction('Delete')}
              >
                Delete
              </li>
            </ul>
          )}
        </div>
        <div className="flex space-x-4">
          <div className="flex items-center space-x-2">
            <label className="text-sm font-medium">Status</label>
            <select
              name="status"
              value={filters.status}
              onChange={handleFilterChange}
              className="border p-2 rounded"
            >
              <option value="All">All</option>
              <option value="Converted">Converted</option>
              <option value="Pending">Pending</option>
            </select>
          </div>
          <div className="flex items-center space-x-2">
            <label className="text-sm font-medium">Date</label>
            <select
              name="date"
              value={filters.date}
              onChange={handleFilterChange}
              className="border p-2 rounded"
            >
              <option value="Last 12 months">Last 12 months</option>
              <option value="Last 6 months">Last 6 months</option>
              <option value="Last 3 months">Last 3 months</option>
            </select>
          </div>
        </div>
        <button className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
            onClick={() => navigate(`/popup/estimateForm`) }
        >
          Create estimate
        </button>
      </div>

      <table className="min-w-full border-collapse border border-gray-200">
        <thead>
          <tr className="bg-gray-100">
            <th className="p-2 border text-left">
              <input
                type="checkbox"
                onChange={handleSelectAll}
                checked={selectedIds.length === filteredEstimates.length && filteredEstimates.length > 0}
              />
            </th>
            <th className="p-2 border text-left">DATE</th>
            <th className="p-2 border text-left">NO.</th>
            <th className="p-2 border text-left">CUSTOMER</th>
            <th className="p-2 border text-left">AMOUNT</th>
            <th className="p-2 border text-left">STATUS</th>
            <th className="p-2 border text-left">ACTION</th>
          </tr>
        </thead>
        <tbody>
          {filteredEstimates.map((estimate) => (
            <tr key={estimate.id} className="hover:bg-gray-50">
              <td className="p-2 border">
                <input
                  type="checkbox"
                  onChange={() => handleCheckboxChange(estimate.id)}
                  checked={selectedIds.includes(estimate.id)}
                />
              </td>
              <td className="p-2 border">{estimate.date}</td>
              <td className="p-2 border">{estimate.no}</td>
              <td className="p-2 border">{estimate.customer}</td>
              <td className="p-2 border">{estimate.amount}</td>
              <td className="p-2 border">
                <span className="px-2 py-1 bg-green-100 text-green-800 text-sm rounded">
                  {estimate.status}
                </span>
              </td>
              <td className="p-2 border">
                <button className="text-blue-600 hover:underline mr-2">Edit</button>
                <button className="text-blue-600 hover:underline">Print</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default EstimatesPage;
