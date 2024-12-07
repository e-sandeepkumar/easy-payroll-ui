import React, { useState } from "react";

const AddContractorPopup = ({ onClose }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [emailContractor, setEmailContractor] = useState(true);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Adding Contractor:", { name, email, emailContractor });
    // Add logic to handle form submission
    onClose(); // Close the popup after submission
  };

  return (
    <div className="fixed inset-0 bg-gray-900 bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-lg p-6 w-1/3">
        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">Add a Contractor</h2>
          <button
            className="text-gray-500 hover:text-gray-800"
            onClick={onClose}
          >
            ✖
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-sm font-bold mb-1">Name</label>
            <input
              type="text"
              className="w-full border px-3 py-2 rounded"
              placeholder="Enter contractor's name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="mb-4">
            <label className="block text-sm font-bold mb-1">Email</label>
            <input
              type="email"
              className="w-full border px-3 py-2 rounded"
              placeholder="Enter contractor's email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="mb-4">
            <label className="inline-flex items-center">
              <input
                type="checkbox"
                className="form-checkbox border-gray-300 rounded"
                checked={emailContractor}
                onChange={(e) => setEmailContractor(e.target.checked)}
              />
              <span className="ml-2 text-sm text-gray-700">
                Email this contractor to complete their profile. They'll get
                their own account to safely share their personal details.
              </span>
            </label>
          </div>

          {/* Footer */}
          <div className="flex justify-between items-center">
            <button
              type="button"
              className="text-blue-600 hover:underline text-sm"
              onClick={() => console.log("Preview clicked")}
            >
              Preview
            </button>
            <button
              type="submit"
              className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
            >
              Add contractor
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddContractorPopup;
