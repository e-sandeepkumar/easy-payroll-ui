import React from "react";

const FilterModal = ({ isVisible, onClose }) => {
  if (!isVisible) return null;

  return (
    <div className="absolute z-10 bg-white shadow-lg rounded-lg p-6 border w-96">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-bold">Filters</h3>
        <button onClick={onClose} className="text-gray-500">✕</button>
      </div>
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700">Vendor</label>
        <select className="mt-1 block w-full border rounded-md p-2 text-gray-700">
          <option>All</option>
          <option>PG&E</option>
          <option>Norton Lumber</option>
          <option>Robertson & Associates</option>
        </select>
      </div>
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700">Bill Date</label>
        <select className="mt-1 block w-full border rounded-md p-2 text-gray-700">
          <option>Last 12 months</option>
          <option>Last 6 months</option>
          <option>Last 3 months</option>
        </select>
      </div>
      <div className="flex gap-4 mb-4">
        <div className="w-1/2">
          <label className="block text-sm font-medium text-gray-700">From</label>
          <input
            type="date"
            className="mt-1 block w-full border rounded-md p-2 text-gray-700"
          />
        </div>
        <div className="w-1/2">
          <label className="block text-sm font-medium text-gray-700">To</label>
          <input
            type="date"
            className="mt-1 block w-full border rounded-md p-2 text-gray-700"
          />
        </div>
      </div>
      <div className="flex justify-between">
        <button
          onClick={onClose}
          className="px-4 py-2 border border-gray-300 text-gray-500 rounded-md"
        >
          Reset
        </button>
        <button className="px-4 py-2 bg-green-500 text-white rounded-md">
          Apply
        </button>
      </div>
    </div>
  );
};

export default FilterModal;
