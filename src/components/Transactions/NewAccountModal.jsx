import React from "react";

const NewAccountModal = ({ onClose, onSave }) => {
  const handleSave = (e) => {
    e.preventDefault();
    onSave();
  };

  return (
    <div className="fixed inset-0 flex justify-end bg-gray-900 bg-opacity-50 z-50">
      <div className="bg-white w-96 h-full shadow-lg flex flex-col">
        {/* Modal Header */}
        <div className="flex justify-between items-center p-4 border-b">
          <h2 className="text-lg font-semibold">New Account</h2>
          <button
            onClick={onClose}
            className="text-gray-600 hover:text-gray-800"
          >
            ✕
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-4 flex-1 overflow-y-auto">
          <form onSubmit={handleSave}>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700">
                Account name *
              </label>
              <input
                type="text"
                className="mt-1 block w-full border rounded-md p-2"
                required
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700">
                Account type *
              </label>
              <select
                className="mt-1 block w-full border rounded-md p-2"
                required
              >
                <option value="">Select account type</option>
                <option value="Bank">Bank</option>
                <option value="Asset">Asset</option>
                <option value="Liability">Liability</option>
              </select>
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700">
                Detail type *
              </label>
              <select
                className="mt-1 block w-full border rounded-md p-2"
                required
              >
                <option value="">Select detail type</option>
                <option value="Checking">Checking</option>
                <option value="Savings">Savings</option>
              </select>
            </div>
            <div className="mb-4">
              <label className="flex items-center">
                <input type="checkbox" className="mr-2" />
                Make this a subaccount
              </label>
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700">
                Description
              </label>
              <textarea
                className="mt-1 block w-full border rounded-md p-2"
                rows="3"
              ></textarea>
            </div>
            <div className="flex justify-end space-x-2">
              <button
                type="button"
                onClick={onClose}
                className="bg-gray-200 text-gray-800 px-4 py-2 rounded-md"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="bg-green-500 text-white px-4 py-2 rounded-md"
              >
                Save
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default NewAccountModal;
