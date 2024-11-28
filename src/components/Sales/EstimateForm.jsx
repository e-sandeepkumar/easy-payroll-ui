import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const EstimateForm = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    customer: "",
    email: "",
    estimateDate: "",
    expirationDate: "",
    tags: "",
    lines: [{ id: 1, product: "", description: "", qty: 0, rate: 0, amount: 0, tax: 0 }],
  });

  // Handle form data changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Handle line changes
  const handleLineChange = (id, field, value) => {
    const updatedLines = formData.lines.map((line) =>
      line.id === id ? { ...line, [field]: value, amount: line.qty * line.rate } : line
    );
    setFormData((prev) => ({ ...prev, lines: updatedLines }));
  };

  // Add a new line
  const addLine = () => {
    setFormData((prev) => ({
      ...prev,
      lines: [...prev.lines, { id: prev.lines.length + 1, product: "", description: "", qty: 0, rate: 0, amount: 0, tax: 0 }],
    }));
  };

  // Clear all lines
  const clearLines = () => {
    setFormData((prev) => ({ ...prev, lines: [] }));
  };

  // Total calculation
  const calculateTotal = () => {
    return formData.lines.reduce((total, line) => total + line.amount, 0);
  };

  return (
    <div className="fixed inset-0 bg-gray-100 p-8 overflow-auto">
      {/* Close Button */}
      <button
        onClick={() => navigate("/sales?tab=estimate")}
        className="absolute top-4 right-4 text-gray-600 hover:text-gray-900"
      >
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12"></path>
        </svg>
      </button>

      {/* Invoice Form */}
      <div className="p-6 bg-gray-100 min-h-screen">
      <div className="bg-white p-4 rounded shadow-lg max-w-5xl mx-auto">
        <h1 className="text-2xl font-bold mb-4">Estimate</h1>

        {/* Customer and Email Section */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-sm font-medium mb-1">Customer</label>
            <select
              name="customer"
              value={formData.customer}
              onChange={handleInputChange}
              className="border p-2 w-full rounded"
            >
              <option value="">Choose a customer</option>
              <option value="Customer A">Customer A</option>
              <option value="Customer B">Customer B</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              className="border p-2 w-full rounded"
              placeholder="Email (Separate emails with a comma)"
            />
          </div>
        </div>

        {/* Dates Section */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-sm font-medium mb-1">Estimate Date</label>
            <input
              type="date"
              name="estimateDate"
              value={formData.estimateDate}
              onChange={handleInputChange}
              className="border p-2 w-full rounded"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Expiration Date</label>
            <input
              type="date"
              name="expirationDate"
              value={formData.expirationDate}
              onChange={handleInputChange}
              className="border p-2 w-full rounded"
            />
          </div>
        </div>

        {/* Product Lines */}
        <div>
          <h2 className="text-lg font-bold mb-2">Products/Services</h2>
          <table className="w-full border mb-4">
            <thead className="bg-gray-200">
              <tr>
                <th className="border p-2">#</th>
                <th className="border p-2">Product/Service</th>
                <th className="border p-2">Description</th>
                <th className="border p-2">Qty</th>
                <th className="border p-2">Rate</th>
                <th className="border p-2">Amount</th>
                <th className="border p-2">Tax</th>
                <th className="border p-2"></th>
              </tr>
            </thead>
            <tbody>
              {formData.lines.map((line, index) => (
                <tr key={line.id}>
                  <td className="border p-2">{index + 1}</td>
                  <td className="border p-2">
                    <input
                      type="text"
                      value={line.product}
                      onChange={(e) => handleLineChange(line.id, "product", e.target.value)}
                      className="border p-1 w-full rounded"
                    />
                  </td>
                  <td className="border p-2">
                    <input
                      type="text"
                      value={line.description}
                      onChange={(e) => handleLineChange(line.id, "description", e.target.value)}
                      className="border p-1 w-full rounded"
                    />
                  </td>
                  <td className="border p-2">
                    <input
                      type="number"
                      value={line.qty}
                      onChange={(e) => handleLineChange(line.id, "qty", Number(e.target.value))}
                      className="border p-1 w-full rounded"
                    />
                  </td>
                  <td className="border p-2">
                    <input
                      type="number"
                      value={line.rate}
                      onChange={(e) => handleLineChange(line.id, "rate", Number(e.target.value))}
                      className="border p-1 w-full rounded"
                    />
                  </td>
                  <td className="border p-2">${line.amount.toFixed(2)}</td>
                  <td className="border p-2">
                    <input
                      type="number"
                      value={line.tax}
                      onChange={(e) => handleLineChange(line.id, "tax", Number(e.target.value))}
                      className="border p-1 w-full rounded"
                    />
                  </td>
                  <td className="border p-2">
                    <button
                      className="text-red-500"
                      onClick={() =>
                        setFormData((prev) => ({
                          ...prev,
                          lines: prev.lines.filter((l) => l.id !== line.id),
                        }))
                      }
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="flex space-x-4">
            <button
              onClick={addLine}
              className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
              Add Lines
            </button>
            <button
              onClick={clearLines}
              className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
            >
              Clear All Lines
            </button>
          </div>
        </div>

        {/* Total Section */}
        <div className="mt-4 text-right">
          <p className="text-lg font-bold">Subtotal: ${calculateTotal().toFixed(2)}</p>
          <button className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700">
            Save
          </button>
        </div>
      </div>
    </div>
    </div>
  );
};

export default EstimateForm;
