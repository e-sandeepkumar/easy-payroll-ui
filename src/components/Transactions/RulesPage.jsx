import React, { useState } from "react";
import { FaPlus, FaChevronDown, FaSearch } from "react-icons/fa";
import { CSVLink } from "react-csv";
import NewRulePopup from "./NewRulePopup"; // Import the popup component

const RulesPage = () => {
  const [rules, setRules] = useState([]); // Empty rules array for now
  const [searchQuery, setSearchQuery] = useState("");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [isNewRuleOpen, setIsNewRuleOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 5;

  const totalPages = Math.ceil(rules.length / rowsPerPage);
  const currentRules = rules.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage
  );

  // Handle file upload
  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      alert(`Uploaded file: ${file.name}`);
      setIsUploadModalOpen(false);
    }
  };

  // Export data
  const exportData = rules.filter((rule) =>
    rule.name?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const headers = [
    { label: "Priority", key: "priority" },
    { label: "Rule Name", key: "name" },
    { label: "Applied To", key: "appliedTo" },
    { label: "Conditions", key: "conditions" },
    { label: "Settings", key: "settings" },
    { label: "Auto-Add", key: "autoAdd" },
    { label: "Status", key: "status" },
  ];

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      {/* Navigation Links */}
      <div className="flex justify-between items-center mb-4">
        <a
          href="#"
          className="text-blue-500 text-sm flex items-center hover:underline"
        >
          Learn about bank rules
        </a>

        {/* New Rule Dropdown */}
        <div className="relative">
          <button
            className="bg-green-500 text-white py-2 px-4 rounded flex items-center"
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
          >
            New rule <FaChevronDown className="ml-2" />
          </button>
          {isDropdownOpen && (
            <ul className="absolute right-0 mt-2 w-48 bg-white border rounded shadow-lg">
              <li
                className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                onClick={() => setIsUploadModalOpen(true)}
              >
                Import rules
              </li>
              <li
                className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                onClick={() => setIsNewRuleOpen(true)} // Open New Rule Popup
              >
                Create New Rule
              </li>
              <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                <CSVLink
                  data={exportData}
                  headers={headers}
                  filename={"rules-export.csv"}
                  className="text-black"
                >
                  Export rules
                </CSVLink>
              </li>
            </ul>
          )}
        </div>
      </div>

      {/* Search Bar */}
      <div className="flex items-center border rounded mb-4 p-2">
        <input
          type="text"
          placeholder="Search by name or conditions"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="flex-1 border-none outline-none px-2"
        />
        <button className="text-gray-500">
          <FaSearch />
        </button>
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-100 text-gray-600 text-sm">
            <tr>
              <th className="py-2 px-4">
                <input type="checkbox" />
              </th>
              <th className="py-2 px-4">Priority</th>
              <th className="py-2 px-4">Rule Name</th>
              <th className="py-2 px-4">Applied To</th>
              <th className="py-2 px-4">Conditions</th>
              <th className="py-2 px-4">Settings</th>
              <th className="py-2 px-4">Auto-Add</th>
              <th className="py-2 px-4">Status</th>
              <th className="py-2 px-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            {currentRules.length > 0 ? (
              currentRules.map((rule, index) => (
                <tr key={index} className="border-t border-gray-200 hover:bg-gray-50">
                  <td className="py-2 px-4">
                    <input type="checkbox" />
                  </td>
                  <td className="py-2 px-4">{rule.priority}</td>
                  <td className="py-2 px-4">{rule.name}</td>
                  <td className="py-2 px-4">{rule.appliedTo}</td>
                  <td className="py-2 px-4">{rule.conditions}</td>
                  <td className="py-2 px-4">{rule.settings}</td>
                  <td className="py-2 px-4">{rule.autoAdd ? "Yes" : "No"}</td>
                  <td className="py-2 px-4">{rule.status}</td>
                  <td className="py-2 px-4 text-blue-500 cursor-pointer">Edit</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="9" className="py-4 text-center text-gray-600 italic">
                  Use rules to save time. Make rules for your frequently occurring transactions and tell Pommala Service exactly what should happen when conditions are met.{" "}
                  <a href="#" className="text-blue-500 hover:underline">
                    Create a rule
                  </a>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex justify-between items-center mt-4">
        <button
          className="px-3 py-1 bg-gray-300 rounded"
          disabled={currentPage === 1}
          onClick={() => setCurrentPage((prev) => prev - 1)}
        >
          Previous
        </button>
        <span>
          Page {currentPage} of {totalPages}
        </span>
        <button
          className="px-3 py-1 bg-gray-300 rounded"
          disabled={currentPage === totalPages || totalPages === 0}
          onClick={() => setCurrentPage((prev) => prev + 1)}
        >
          Next
        </button>
      </div>

      {/* Import Modal */}
      {isUploadModalOpen && (
        <div className="fixed inset-0 bg-gray-800 bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h2 className="text-lg font-bold mb-4">Import Rules</h2>
            <input
              type="file"
              accept=".csv"
              onChange={handleFileUpload}
              className="mb-4"
            />
            <div className="flex justify-end space-x-4">
              <button
                className="bg-gray-300 text-black py-2 px-4 rounded"
                onClick={() => setIsUploadModalOpen(false)}
              >
                Cancel
              </button>
              <button className="bg-green-500 text-white py-2 px-4 rounded">
                Upload
              </button>
            </div>
          </div>
        </div>
      )}

      {/* New Rule Popup */}
      {isNewRuleOpen && (
        <NewRulePopup onClose={() => setIsNewRuleOpen(false)} />
      )}
    </div>
  );
};

export default RulesPage;
