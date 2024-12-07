import React, { useState } from "react";

const PayContractorsPopup = ({ onClose }) => {
  const [bankAccount, setBankAccount] = useState("");
  const [payDate, setPayDate] = useState("2024-12-07");
  const [contractors, setContractors] = useState([
    {
      id: 1,
      name: "Brosnahan Insurance Agency",
      payMethod: "Paper check",
      transactionInfo: "",
      fixedPay: 0.0,
      totalPay: 0.0,
      expanded: false,
      selected: false,
      details: {
        checkNumber: "",
        account: "",
        description: "",
        customer: "",
        amount: 0.0,
      },
    },
  ]);

  const handleCheckboxToggle = (id) => {
    setContractors((prev) =>
      prev.map((contractor) =>
        contractor.id === id
          ? {
              ...contractor,
              selected: !contractor.selected,
              expanded: !contractor.selected, // Toggle expanded state based on selection
            }
          : contractor
      )
    );
  };

  const handleDetailChange = (id, field, value) => {
    setContractors((prev) =>
      prev.map((contractor) =>
        contractor.id === id
          ? {
              ...contractor,
              details: {
                ...contractor.details,
                [field]: value,
              },
            }
          : contractor
      )
    );
  };

  const isPreviewEnabled = contractors.some((contractor) => contractor.selected);

  return (
    <div className="fixed inset-0 bg-white z-50 overflow-y-auto">
      {/* Close Button */}
      <button
        className="absolute top-4 right-4 text-gray-500 hover:text-gray-800"
        onClick={onClose}
      >
        ✖
      </button>

      {/* Popup Content */}
      <div className="p-6 max-w-5xl mx-auto">
        <h1 className="text-2xl font-bold mb-4">Contractor Pay: All Contractors</h1>

        {/* Bank Account and Pay Date */}
        <div className="grid grid-cols-2 gap-6 mb-6">
          <div>
            <label className="block text-sm font-bold mb-1">Corresponding account in QuickBooks</label>
            <select
              className={`w-full border px-3 py-2 rounded ${
                !bankAccount ? "border-red-500" : "border-gray-300"
              }`}
              value={bankAccount}
              onChange={(e) => setBankAccount(e.target.value)}
            >
              <option value="">Choose your bank account name</option>
              <option value="checking">Checking</option>
              <option value="savings">Savings</option>
            </select>
            {!bankAccount && <p className="text-red-500 text-sm mt-1">Required</p>}
          </div>
          <div>
            <label className="block text-sm font-bold mb-1">Pay date</label>
            <input
              type="date"
              className="w-full border px-3 py-2 rounded"
              value={payDate}
              onChange={(e) => setPayDate(e.target.value)}
            />
          </div>
        </div>

        {/* Contractors Table */}
        <div className="border-t border-gray-300 mt-6">
          <table className="w-full text-left border-collapse mt-4">
            <thead>
              <tr className="text-gray-500 text-sm border-b">
                <th className="px-4 py-2">Contractor</th>
                <th className="px-4 py-2">Pay Method</th>
                <th className="px-4 py-2">Transaction Info</th>
                <th className="px-4 py-2 text-right">Fixed Pay</th>
                <th className="px-4 py-2 text-right">Total Pay</th>
              </tr>
            </thead>
            <tbody>
              {contractors.map((contractor) => (
                <React.Fragment key={contractor.id}>
                  <tr className="text-gray-700 text-sm border-b">
                    <td className="px-4 py-2">
                      <input
                        type="checkbox"
                        className="mr-2"
                        checked={contractor.selected}
                        onChange={() => handleCheckboxToggle(contractor.id)}
                      />
                      {contractor.name}
                    </td>
                    <td className="px-4 py-2">{contractor.payMethod}</td>
                    <td className="px-4 py-2">{contractor.transactionInfo || "---"}</td>
                    <td className="px-4 py-2 text-right">${contractor.fixedPay.toFixed(2)}</td>
                    <td className="px-4 py-2 text-right">${contractor.totalPay.toFixed(2)}</td>
                  </tr>
                  {contractor.expanded && (
                    <tr className="bg-gray-50 text-gray-700 text-sm border-b">
                      <td colSpan="5" className="px-4 py-4">
                        <div className="grid grid-cols-3 gap-4">
                          <div>
                            <label className="block text-sm font-bold mb-1">Check number</label>
                            <input
                              type="text"
                              className="w-full border px-3 py-2 rounded"
                              value={contractor.details.checkNumber}
                              onChange={(e) =>
                                handleDetailChange(contractor.id, "checkNumber", e.target.value)
                              }
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-bold mb-1">Account</label>
                            <select
                              className="w-full border px-3 py-2 rounded"
                              value={contractor.details.account}
                              onChange={(e) =>
                                handleDetailChange(contractor.id, "account", e.target.value)
                              }
                            >
                              <option value="">Select an account</option>
                              <option value="expense">Expense</option>
                              <option value="income">Income</option>
                            </select>
                          </div>
                          <div>
                            <label className="block text-sm font-bold mb-1">Description (optional)</label>
                            <input
                              type="text"
                              className="w-full border px-3 py-2 rounded"
                              placeholder="What's this for?"
                              value={contractor.details.description}
                              onChange={(e) =>
                                handleDetailChange(contractor.id, "description", e.target.value)
                              }
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-bold mb-1">Customer</label>
                            <select
                              className="w-full border px-3 py-2 rounded"
                              value={contractor.details.customer}
                              onChange={(e) =>
                                handleDetailChange(contractor.id, "customer", e.target.value)
                              }
                            >
                              <option value="">Select a customer</option>
                              <option value="customer1">Customer 1</option>
                              <option value="customer2">Customer 2</option>
                            </select>
                          </div>
                          <div>
                            <label className="block text-sm font-bold mb-1">Amount</label>
                            <input
                              type="number"
                              className="w-full border px-3 py-2 rounded"
                              value={contractor.details.amount}
                              onChange={(e) =>
                                handleDetailChange(contractor.id, "amount", e.target.value)
                              }
                            />
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              ))}
            </tbody>
          </table>
        </div>

        {/* Footer Buttons */}
        <div className="flex justify-between mt-6">
          <button className="bg-gray-100 text-gray-700 px-4 py-2 rounded hover:bg-gray-200"

          >
            Cancel
          </button>
          <button
            className={`px-4 py-2 rounded ${
              isPreviewEnabled
                ? "bg-green-600 text-white hover:bg-green-700"
                : "bg-gray-300 text-gray-500 cursor-not-allowed"
            }`}
            disabled={!isPreviewEnabled}
          >
            Preview
          </button>
        </div>
      </div>
    </div>
  );
};

export default PayContractorsPopup;
