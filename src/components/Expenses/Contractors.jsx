import React, { useState } from "react";

const Contractors = () => {
  const [filterStatus, setFilterStatus] = useState("Active");
  const [search, setSearch] = useState("");

  const contractors = [
    {
      id: 1,
      name: "Brosnahan Insurance Agency",
      status: "W-9 ready",
    },
    // Add more contractors here if needed
  ];

  // Filtered contractors based on search and status
  const filteredContractors = contractors.filter(
    (contractor) =>
      contractor.name.toLowerCase().includes(search.toLowerCase()) &&
      (filterStatus === "Active" || filterStatus === "Inactive")
  );

  return (
    <div className="p-6 max-w-4xl mx-auto bg-gray-100 min-h-screen">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-xl font-bold">Contractors</h1>
        <a href="#" className="text-blue-600 hover:underline">
          View all contractor payments
        </a>
      </div>

      {/* Search and Filter */}
      <div className="mt-4 flex justify-between items-center">
        <div className="flex items-center gap-4">
          <input
            type="text"
            placeholder="Find a contractor"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border rounded-md px-4 py-2 w-full max-w-sm"
          />
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="border rounded-md px-4 py-2"
          >
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>
        {/* Buttons on the right */}
        <div className="flex gap-4">
          <button className="bg-green-600 text-white px-4 py-2 rounded-md">
            Prepare 1099s
          </button>
          <button className="bg-green-600 text-white px-4 py-2 rounded-md">
            Add a contractor
          </button>
          <button className="bg-green-600 text-white px-4 py-2 rounded-md">
            Pay contractors
          </button>
        </div>
      </div>

      {/* Contractors List */}
      <div className="mt-6">
        {filteredContractors.length > 0 ? (
          filteredContractors.map((contractor) => (
            <div
              key={contractor.id}
              className="flex justify-between items-center p-4 border rounded-md mt-4 bg-white"
            >
              <div>
                <h2 className="text-lg font-medium">{contractor.name}</h2>
                <p className="text-sm text-gray-600">{contractor.status}</p>
              </div>
              <div className="flex items-center gap-4">
                <a href="#" className="text-blue-600 hover:underline">
                  View Last Payment
                </a>
                <a href="#" className="text-blue-600 hover:underline">
                  Write check
                </a>
              </div>
            </div>
          ))
        ) : (
          <p className="text-gray-500">No contractors found.</p>
        )}
      </div>
    </div>
  );
};


export default Contractors;
