import React, { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import EditPopup from "./EditPopup";
import PaymentPage from "./PaymentPage";
import { FaChevronDown, FaPencilAlt } from "react-icons/fa"; // Importing React Icons

const ContractorDetails = () => {
  const { name } = useParams();
  const navigate = useNavigate(); // Hook for navigation
  const [isModalOpen, setModalOpen] = useState(false);
  const [activeStatus, setActiveStatus] = useState("Active");
  const [activeTab, setActiveTab] = useState("Details"); // Track the active tab
  const [dropdownOpen, setDropdownOpen] = useState(false); // Manage dropdown visibility


  const [contractorDetails, setContractorDetails] = useState({
    contractorType: "Individual",
    title: "",
    firstName: "Nick",
    middleName: "",
    lastName: "Brosnahan",
    suffix: "",
    displayName: "Brosnahan Insurance Agency",
    ssn: "XXX-XX-9875",
    address: "P.O. Box 5",
    city: "Middlefield",
    state: "CA",
    zip: "94482",
  });

  const handleSave = (updatedData) => {
    setContractorDetails(updatedData);
  };
  const toggleDropdown = () => {
    setDropdownOpen(!dropdownOpen);
  };
  const handleOptionSelect = (option) => {
    console.log(`${option} selected`);
    setDropdownOpen(false); // Close dropdown after selection
    if (option === "Create Expense") {
      navigate("/expensePopup"); // Redirect to Expense page
    }
    if (option === "Create Bill") {
      navigate("/expensePopup"); // Redirect to Expense page
    }
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      {/* Header Section */}
       <header className="flex justify-between items-center mb-6">
          <Link to="/payroll?tab=contractors" className="text-blue-600 hover:underline text-sm">
            &lt; Contractors
          </Link>

          {/* Write Check Button with Dropdown */}
          <div className="relative inline-block text-left">
            <button
              className="bg-green-600 text-white px-4 py-2 rounded inline-flex items-center"
              onClick={toggleDropdown}
            >
              Write check
              <FaChevronDown className="ml-2" />
            </button>

            {/* Dropdown Menu */}
            {dropdownOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-white shadow-lg rounded z-10">
                <button
                  className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left"
                  onClick={() => handleOptionSelect("Create Expense")}
                >
                  Create expense
                </button>
                <button
                  className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left"
                  onClick={() => handleOptionSelect("Create Bill")}
                >
                  Create bill
                </button>
              </div>
            )}
          </div>
        </header>

      <h1 className="text-2xl font-bold mb-4">{contractorDetails.displayName}</h1>

      {/* Tabs */}
      <div className="border-b border-gray-300 mb-4">
        <div className="flex gap-4">
          <button
            className={`px-4 py-2 ${
              activeTab === "Details" ? "border-b-2 border-green-600 text-green-600" : "text-gray-500"
            }`}
            onClick={() => setActiveTab("Details")}
          >
            Details
          </button>
          <button
            className={`px-4 py-2 ${
              activeTab === "Payments" ? "border-b-2 border-green-600 text-green-600" : "text-gray-500"
            }`}
            onClick={() => setActiveTab("Payments")}
          >
            Payments
          </button>
          <button
            className={`px-4 py-2 ${
              activeTab === "Documents" ? "border-b-2 border-green-600 text-green-600" : "text-gray-500"
            }`}
            onClick={() => setActiveTab("Documents")}
          >
            Documents
          </button>
        </div>
      </div>

      {/* Tab Content */}
      {activeTab === "Details" && (
        <div className="bg-white p-4 shadow rounded">
          <div className="flex justify-between items-center mb-4">
            {/* Left Side - Active/Inactive Dropdown */}
            <select
              className="border border-gray-300 rounded px-4 py-2"
              value={activeStatus}
              onChange={(e) => setActiveStatus(e.target.value)}
            >
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>

            {/* Right Side - Edit Button */}
            <button
              className="text-green-600 hover:underline text-sm"
              onClick={() => setModalOpen(true)}
            >
              ✏️ Edit
            </button>
          </div>

          <h2 className="text-lg font-bold mb-4">Personal details</h2>
          <div className="grid grid-cols-2 gap-4">
            <div>
              Contractor type: <strong>{contractorDetails.contractorType}</strong>
            </div>
            <div>
              Name:{" "}
              <strong>
                {contractorDetails.firstName} {contractorDetails.lastName}
              </strong>
            </div>
            <div>
              Address:{" "}
              <strong>
                {contractorDetails.address}, {contractorDetails.city},{" "}
                {contractorDetails.zip}
              </strong>
            </div>
          </div>
        </div>
      )}

      {activeTab === "Payments" && (
        <PaymentPage />
      )}

      {activeTab === "Documents" && (
        <div className="bg-white p-4 shadow rounded">
          <h2 className="text-lg font-bold mb-4">Documents</h2>
          <p>Uploaded documents or document management will be displayed here.</p>
        </div>
      )}

      {/* Edit Popup */}
      <EditPopup
        isOpen={isModalOpen}
        onClose={() => setModalOpen(false)}
        contractor={contractorDetails}
        onSave={handleSave}
      />
    </div>
  );
};

export default ContractorDetails;
