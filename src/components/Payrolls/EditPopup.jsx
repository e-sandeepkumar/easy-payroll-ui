import React, { useState } from "react";

const EditPopup = ({ isOpen, onClose, contractor, onSave }) => {
  const [formData, setFormData] = useState(contractor);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData); // Pass the updated data to the parent
    onClose(); // Close the modal
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed top-0 right-0 h-full w-96 bg-white shadow-lg p-6 overflow-y-auto z-50"
      style={{ transition: "transform 0.3s ease-in-out", transform: "translateX(0)" }}
    >
      <button
        className="absolute top-4 right-4 text-gray-600 hover:text-gray-900"
        onClick={onClose}
      >
        ✖
      </button>
      <h2 className="text-xl font-bold mb-4">Personal details</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label className="block text-sm font-bold mb-1">Contractor type *</label>
          <div className="flex items-center gap-4">
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="contractorType"
                value="Individual"
                checked={formData.contractorType === "Individual"}
                onChange={handleInputChange}
              />
              Individual - files taxes using a Social Security number (most common).
            </label>
          </div>
          <div className="flex items-center gap-4 mt-2">
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="contractorType"
                value="Business"
                checked={formData.contractorType === "Business"}
                onChange={handleInputChange}
              />
              Business - files taxes using an Employer Identification Number (EIN).
            </label>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-4 mb-4">
          <input
            className="border px-3 py-2"
            placeholder="Title"
            name="title"
            value={formData.title || ""}
            onChange={handleInputChange}
          />
          <input
            className="border px-3 py-2"
            placeholder="First"
            name="firstName"
            value={formData.firstName || ""}
            onChange={handleInputChange}
          />
          <input
            className="border px-3 py-2"
            placeholder="Middle"
            name="middleName"
            value={formData.middleName || ""}
            onChange={handleInputChange}
          />
        </div>
        <div className="grid grid-cols-3 gap-4 mb-4">
          <input
            className="border px-3 py-2 col-span-2"
            placeholder="Last"
            name="lastName"
            value={formData.lastName || ""}
            onChange={handleInputChange}
          />
          <input
            className="border px-3 py-2"
            placeholder="Suffix"
            name="suffix"
            value={formData.suffix || ""}
            onChange={handleInputChange}
          />
        </div>
        <div className="mb-4">
          <label className="block text-sm font-bold mb-1">Display name</label>
          <input
            className="border px-3 py-2 w-full"
            name="displayName"
            value={formData.displayName || ""}
            onChange={handleInputChange}
          />
        </div>
        <div className="mb-4">
          <label className="block text-sm font-bold mb-1">Social Security number</label>
          <input
            className="border px-3 py-2 w-full"
            name="ssn"
            value={formData.ssn || ""}
            onChange={handleInputChange}
          />
        </div>
        <div className="mb-4">
          <label className="block text-sm font-bold mb-1">Address *</label>
          <textarea
            className="border px-3 py-2 w-full"
            name="address"
            value={formData.address || ""}
            onChange={handleInputChange}
          />
        </div>
        <div className="grid grid-cols-3 gap-4 mb-4">
          <input
            className="border px-3 py-2"
            placeholder="City"
            name="city"
            value={formData.city || ""}
            onChange={handleInputChange}
          />
          <select
            className="border px-3 py-2"
            name="state"
            value={formData.state || ""}
            onChange={handleInputChange}
          >
            <option>CA</option>
            <option>NY</option>
            <option>TX</option>
          </select>
          <input
            className="border px-3 py-2"
            placeholder="ZIP code"
            name="zip"
            value={formData.zip || ""}
            onChange={handleInputChange}
          />
        </div>
        <button
          type="submit"
          className="bg-green-600 text-white px-4 py-2 rounded w-full mt-4"
        >
          Save
        </button>
      </form>
    </div>
  );
};

export default EditPopup;
