import React, { useState } from "react";
import { Link } from "react-router-dom";
import Prepare1099sPopup from "./Prepare1099sPopup";
import PayContractorsPopup from "./PayContractorsPopup";
import AddContractorPopup from "./AddContractorPopup";

const ContractorPage = () => {
  const [filter, setFilter] = useState("Active");
  const [searchTerm, setSearchTerm] = useState("");
  const [is1099PopupOpen, set1099PopupOpen] = useState(false);
  const [isPayContractorsPopupOpen, setPayContractorsPopupOpen] = useState(false);
  const [isAddContractorPopupOpen, setAddContractorPopupOpen] = useState(false);
  const contractors = [
    {
      name: "Brosnahan Insurance Agency",
      date: "2024-11-07",
      type: "Payment",
      paymentMethod: "Check",
      status: "N/A",
      amount: 2000.0,
      isW9Ready: true,
    },
    {
      name: "ABC Contracting Services",
      date: "2024-10-25",
      type: "Payment",
      paymentMethod: "Bank Transfer",
      status: "Completed",
      amount: 1500.0,
      isW9Ready: false,
    },
    {
      name: "XYZ Consulting Group",
      date: "2024-09-15",
      type: "Invoice",
      paymentMethod: "Credit Card",
      status: "Pending",
      amount: 3000.0,
      isW9Ready: true,
    },
  ];

  const filteredContractors = contractors.filter((contractor) =>
    contractor.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <header className="flex justify-between items-center mb-6">
        <h1 className="text-xl font-bold">Contractors</h1>
        <a href="#" className="text-blue-600 hover:underline text-sm">
          View all contractor payments
        </a>
      </header>

      <div className="flex items-center gap-4 mb-4">
        <input
          type="text"
          className="border border-gray-300 rounded px-4 py-2 w-64"
          placeholder="Find a contractor"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <select
          className="border border-gray-300 rounded px-4 py-2"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>
        <div className="flex gap-2">
          <button className="bg-green-600 text-white px-4 py-2 rounded"
            onClick={() => set1099PopupOpen(true)}
          >
            Prepare 1099s
          </button>
          <button className="bg-green-600 text-white px-4 py-2 rounded"
            onClick={() => setAddContractorPopupOpen(true)}
          >
            Add a contractor
          </button>
          <button className="bg-green-600 text-white px-4 py-2 rounded"
            onClick={() => setPayContractorsPopupOpen(true)}
          >
            Pay contractors
          </button>
        </div>
      </div>

      <div className="bg-white shadow rounded">
        {filteredContractors.length > 0 ? (
          filteredContractors.map((contractor, index) => (
            <div
              key={index}
              className="p-4 border-b border-gray-200 flex items-center justify-between"
            >
            <Link
              to={`/contractor/${contractor.name}`}
              className="text-lg font-semibold text-blue-600 hover:underline"
            >
              {contractor.name}
            </Link>
              <div>
                <h2 className="text-lg font-semibold">{contractor.name}</h2>
                <p className="text-sm text-gray-500">
                  W-9 ready: {contractor.isW9Ready ? "✅" : "❌"}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Date: {contractor.date}</p>
                <p className="text-sm text-gray-500">Type: {contractor.type}</p>
                <p className="text-sm text-gray-500">
                  Payment method: {contractor.paymentMethod}
                </p>
                <p className="text-sm text-gray-500">Status: {contractor.status}</p>
              </div>
              <div className="text-right">
                <p className="text-lg font-bold">
                  ${contractor.amount.toFixed(2)}
                </p>
                <button className="text-blue-600 hover:underline text-sm">
                  Write check
                </button>
              </div>
            </div>
          ))
        ) : (
          <p className="p-4 text-gray-500 text-center">No contractors found.</p>
        )}
      </div>
      {/* Prepare 1099s Popup */}
        {is1099PopupOpen && (
          <Prepare1099sPopup onClose={() => set1099PopupOpen(false)} />
        )}
      {/* Pay Contractors Popup */}
        {isPayContractorsPopupOpen && (
            <PayContractorsPopup onClose={() => setPayContractorsPopupOpen(false)} />
        )}
      {/* Add Contractor Popup */}
        {isAddContractorPopupOpen && (
          <AddContractorPopup onClose={() => setAddContractorPopupOpen(false)} />
        )}
    </div>
  );
};

export default ContractorPage;
