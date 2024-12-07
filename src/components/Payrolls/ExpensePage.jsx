import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaTrash } from "react-icons/fa";

const ExpensePage = ({ onClose }) => {
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);

    const handleClose = () => {
      setIsModalOpen(true); // Open confirmation modal
    };

    const handleConfirmClose = () => {
      setIsModalOpen(false); // Close modal
      navigate(-1); // Navigate back to the previous page
    };

    const handleCancelClose = () => {
      setIsModalOpen(false); // Close modal without navigating
    };

// State for form values
  const [formValues, setFormValues] = useState({
      payee: "Brosnahan Insurance Agency",
      paymentAccount: "Checking",
      paymentDate: "2024-12-07",
      paymentMethod: "Check",
      refNo: "",
      tags: "",
      memo: "",
      categories: [
        { id: 1, category: "", title: "", amount: "", billable: false, tax: false },
      ],
    });

    // Handle Clear Button for Entire Form
    const handleClear = () => {
      setFormValues({
        ...formValues,
        payee: "",
        paymentAccount: "Checking",
        paymentDate: "",
        paymentMethod: "Check",
        refNo: "",
        tags: "",
        memo: "",
        categories: [{ id: 1, category: "", title: "", amount: "", billable: false, tax: false }],
      });
    };

  // Handle Add Lines in Category Details
  const handleAddLine = () => {
    setFormValues({
      ...formValues,
      categories: [
        ...formValues.categories,
        { id: formValues.categories.length + 1, category: "", title: "", amount: "", billable: false, tax: false },
      ],
    });
  };

  // Handle Clear Specific Row
    const handleClearRow = (index) => {
      const updatedCategories = [...formValues.categories];
      updatedCategories[index] = { id: updatedCategories[index].id, category: "", title: "", amount: "", billable: false, tax: false };
      setFormValues({ ...formValues, categories: updatedCategories });
    };

  // Handle Clear Lines in Category Details
  const handleClearLines = () => {
    setFormValues({ ...formValues, categories: [] });
  };

  // Handle Input Change in Category Details
  const handleCategoryChange = (index, field, value) => {
    const updatedCategories = [...formValues.categories];
    updatedCategories[index][field] = value;
    setFormValues({ ...formValues, categories: updatedCategories });
  };



  return (
    <div className="fixed inset-0 bg-white z-50 overflow-y-auto">
      {/* Header Section */}
      <div className="flex justify-between items-center p-6 border-b border-gray-300">
        <h1 className="text-2xl font-bold">Expense</h1>
        <button
          className="text-gray-500 hover:text-gray-800"
          onClick={handleClose}
        >
          ✖
        </button>
      </div>

      {/* Main Content */}
      <div className="p-6">
        <div className="flex gap-6">
          {/* Autofill Section */}
          <div className="w-1/3 bg-gray-100 p-4 shadow rounded">
            <h2 className="text-lg font-bold mb-4">Autofill this expense</h2>
            <div className="border-dashed border-2 border-gray-300 h-32 flex flex-col justify-center items-center text-gray-500 text-sm">
              <button className="bg-green-600 text-white px-4 py-2 rounded mb-2">
                Autofill from file
              </button>
              <p>or drag and drop here</p>
              <p className="text-xs">Supported formats: PDF, PNG, JPEG, JPG</p>
            </div>
          </div>

          {/* Expense Form Section */}
          <div className="w-2/3 bg-gray-100 p-4 shadow rounded">
            {/* Payee & Payment Details */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div>
                <label className="block text-sm font-bold mb-1">Payee</label>
                <input
                  type="text"
                  className="w-full border px-3 py-2 rounded"
                  placeholder="Enter payee"
                  defaultValue="Brosnahan Insurance Agency"
                />
              </div>
              <div>
                <label className="block text-sm font-bold mb-1">
                  Payment account
                </label>
                <select className="w-full border px-3 py-2 rounded">
                  <option>Checking</option>
                  <option>Savings</option>
                </select>
                <p className="text-sm text-gray-500 mt-1">Balance: $1,201.00</p>
              </div>
            </div>

            {/* Additional Form Fields */}
            <div className="grid grid-cols-4 gap-4 mb-6">
              <div>
                <label className="block text-sm font-bold mb-1">
                  Payment date
                </label>
                <input
                  type="date"
                  className="w-full border px-3 py-2 rounded"
                  defaultValue="2024-12-07"
                />
              </div>
              <div>
                <label className="block text-sm font-bold mb-1">
                  Payment method
                </label>
                <select className="w-full border px-3 py-2 rounded">
                  <option>Check</option>
                  <option>Direct deposit</option>
                  <option>Other</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-bold mb-1">Ref no.</label>
                <input
                  type="text"
                  className="w-full border px-3 py-2 rounded"
                  placeholder="Enter ref no."
                />
              </div>
              <div>
                <label className="block text-sm font-bold mb-1">Tags</label>
                <input
                  type="text"
                  className="w-full border px-3 py-2 rounded"
                  placeholder="Start typing to add a tag"
                />
              </div>
            </div>

            {/* Category Details */}
              <div className="bg-white mt-6 p-4 rounded shadow">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="font-bold text-lg">Category Details</h2>
                  <div className="flex gap-2">
                    <button
                      className="bg-green-600 text-white px-4 py-2 rounded"
                      onClick={handleAddLine}
                    >
                      Add lines
                    </button>
                    <button
                      className="bg-red-600 text-white px-4 py-2 rounded"
                      onClick={() => setFormValues({ ...formValues, categories: [] })}
                    >
                      Clear lines
                    </button>
                  </div>
                </div>

                <div className="border border-gray-300 rounded">
                  {/* Table Header */}
                  <div className="grid grid-cols-6 text-gray-500 bg-gray-100 px-4 py-2">
                    <div>Category</div>
                    <div>Title</div>
                    <div>Amount</div>
                    <div>Billable</div>
                    <div>Tax</div>
                    <div>Actions</div>
                  </div>

                  {/* Table Rows */}
                  {formValues.categories.length === 0 ? (
                    <p className="text-center text-gray-500 py-4">No categories added.</p>
                  ) : (
                    formValues.categories.map((category, index) => (
                      <div
                        key={category.id}
                        className="grid grid-cols-6 items-center px-4 py-2 border-b last:border-0"
                      >
                        <input
                          type="text"
                          placeholder="Category"
                          className="border px-2 py-1 rounded"
                          value={category.category}
                          onChange={(e) => handleCategoryChange(index, "category", e.target.value)}
                        />
                        <input
                          type="text"
                          placeholder="Title"
                          className="border px-2 py-1 rounded"
                          value={category.title}
                          onChange={(e) => handleCategoryChange(index, "title", e.target.value)}
                        />
                        <input
                          type="text"
                          placeholder="Amount"
                          className="border px-2 py-1 rounded"
                          value={category.amount}
                          onChange={(e) => handleCategoryChange(index, "amount", e.target.value)}
                        />
                        <input
                          type="checkbox"
                          className="mx-auto"
                          checked={category.billable}
                          onChange={(e) => handleCategoryChange(index, "billable", e.target.checked)}
                        />
                        <input
                          type="checkbox"
                          className="mx-auto"
                          checked={category.tax}
                          onChange={(e) => handleCategoryChange(index, "tax", e.target.checked)}
                        />
                        <button
                          className="text-red-600 hover:text-red-800"
                          onClick={() => handleClearRow(index)}
                        >
                          <FaTrash />
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </div>

            {/* Footer Buttons */}
            <div className="flex justify-between mt-6">
              <button className="bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded mr-2"
                onClick={handleClose}
              >
                Cancel
              </button>
              <button
                 className="bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded"
                 onClick={handleClear}
              >
                 Clear
              </button>
              <button className="bg-green-600 text-white px-4 py-2 rounded">
                Save
              </button>
            </div>
          </div>
        </div>
      </div>
      {/* Confirmation Modal */}
        {isModalOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-10">
            <div className="bg-white p-6 rounded shadow-lg text-center">
              <h2 className="text-lg font-bold mb-4">Are you sure?</h2>
              <p className="text-gray-500 mb-6">
                Any unsaved changes will be lost. Do you want to close?
              </p>
              <div className="flex justify-center gap-4">
                <button
                  className="bg-gray-300 text-gray-700 px-4 py-2 rounded"
                  onClick={handleCancelClose}
                >
                  Cancel
                </button>
                <button
                  className="bg-red-600 text-white px-4 py-2 rounded"
                  onClick={handleConfirmClose}
                >
                  Yes, close
                </button>
              </div>
            </div>
          </div>
        )}
    </div>
  );
};

export default ExpensePage;
