import React from "react";
import { useNavigate } from "react-router-dom";

const SalesInvoiceForm = () => {
  const navigate = useNavigate();

  return (
    <div className="fixed inset-0 bg-gray-100 p-8 overflow-auto">
      {/* Close Button */}
      <button
        onClick={() => navigate("/sales?tab=allSale")}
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
      <div className="bg-white shadow-lg rounded-lg p-6">
        <h2 className="text-2xl font-bold mb-6">Invoice</h2>
        <form className="space-y-6">
          {/* Customer and Email */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Customer</label>
              <select
                className="w-full border border-gray-300 rounded px-3 py-2"
                placeholder="Select a customer"
              >
                <option>Select a customer</option>
                <option>Customer 1</option>
                <option>Customer 2</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Customer email</label>
              <input
                type="email"
                className="w-full border border-gray-300 rounded px-3 py-2"
                placeholder="Separate emails with a comma"
              />
            </div>
          </div>

          {/* Address and Invoice Details */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Billing address</label>
              <textarea
                rows="3"
                className="w-full border border-gray-300 rounded px-3 py-2"
                placeholder="Enter billing address"
              />
            </div>
            <div className="space-y-2">
              <div>
                <label className="block text-sm font-medium mb-1">Terms</label>
                <select className="w-full border border-gray-300 rounded px-3 py-2">
                  <option>Net 30</option>
                  <option>Net 15</option>
                  <option>Due on receipt</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Invoice date</label>
                <input type="date" className="w-full border border-gray-300 rounded px-3 py-2" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Due date</label>
                <input type="date" className="w-full border border-gray-300 rounded px-3 py-2" />
              </div>
            </div>
          </div>

          {/* Product/Service Table */}
          <div>
            <table className="w-full border-collapse border border-gray-300 text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="border border-gray-300 p-2">#</th>
                  <th className="border border-gray-300 p-2">Product/Service</th>
                  <th className="border border-gray-300 p-2">Description</th>
                  <th className="border border-gray-300 p-2">Qty</th>
                  <th className="border border-gray-300 p-2">Rate</th>
                  <th className="border border-gray-300 p-2">Amount</th>
                  <th className="border border-gray-300 p-2">Tax</th>
                  <th className="border border-gray-300 p-2">Action</th>
                </tr>
              </thead>
              <tbody>
                {[1, 2].map((row, index) => (
                  <tr key={index}>
                    <td className="border border-gray-300 p-2 text-center">{index + 1}</td>
                    <td className="border border-gray-300 p-2">
                      <input type="text" className="w-full border border-gray-300 rounded px-2" />
                    </td>
                    <td className="border border-gray-300 p-2">
                      <input type="text" className="w-full border border-gray-300 rounded px-2" />
                    </td>
                    <td className="border border-gray-300 p-2">
                      <input
                        type="number"
                        className="w-full border border-gray-300 rounded px-2"
                      />
                    </td>
                    <td className="border border-gray-300 p-2">
                      <input
                        type="number"
                        className="w-full border border-gray-300 rounded px-2"
                      />
                    </td>
                    <td className="border border-gray-300 p-2 text-right">$0.00</td>
                    <td className="border border-gray-300 p-2">
                      <input
                        type="checkbox"
                        className="border border-gray-300 rounded px-2"
                      />
                    </td>
                    <td className="border border-gray-300 p-2 text-center">
                      <button type="button" className="text-red-500 hover:text-red-700">
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Subtotal and Total */}
          <div className="flex justify-end space-x-6">
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sm font-medium">Subtotal:</span>
                <span>$0.00</span>
              </div>
              <div className="flex justify-between mb-2">
                <span className="text-sm font-medium">Discount:</span>
                <input
                  type="number"
                  className="w-24 border border-gray-300 rounded px-2"
                  placeholder="0%"
                />
              </div>
              <div className="flex justify-between mb-2">
                <span className="text-sm font-medium">Tax:</span>
                <span>$0.00</span>
              </div>
              <div className="flex justify-between font-bold">
                <span>Total:</span>
                <span>$0.00</span>
              </div>
            </div>
          </div>

          {/* Footer Buttons */}
          <div className="flex justify-between">
            <button
              type="button"
              className="px-4 py-2 bg-gray-200 text-gray-700 rounded"
              onClick={() => navigate("/")}
            >
              Cancel
            </button>
            <button type="submit" className="px-4 py-2 bg-green-600 text-white rounded">
              Save and send
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SalesInvoiceForm;
