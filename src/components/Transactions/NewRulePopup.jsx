import React, { useState } from "react";
import { FaTrash } from "react-icons/fa";

const NewRulePopup = ({ onClose }) => {
  const [conditions, setConditions] = useState([
    { field: "Description", condition: "Contains", value: "" },
  ]);

  // Handle changes in condition rows
  const handleConditionChange = (index, field, value) => {
    const updatedConditions = [...conditions];
    updatedConditions[index][field] = value;
    setConditions(updatedConditions);
  };

  // Add a new condition row
  const handleAddCondition = () => {
    setConditions([...conditions, { field: "Description", condition: "Contains", value: "" }]);
  };

  // Delete a condition row
  const handleDeleteCondition = (index) => {
    const updatedConditions = conditions.filter((_, i) => i !== index);
    setConditions(updatedConditions);
  };

  return (
    <div className="fixed inset-0 flex items-center justify-end bg-gray-800 bg-opacity-50 z-50">
      <div className="bg-white w-full max-w-md h-screen overflow-auto shadow-lg">
        <div className="p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-bold">Create rule</h2>
            <button className="text-gray-500 hover:text-gray-800" onClick={onClose}>
              &times;
            </button>
          </div>

          <p className="text-sm text-gray-600 mb-4">
            Rules only apply to unreviewed transactions.
          </p>

          {/* Rule Name */}
          <div className="mb-4">
            <label className="block text-sm font-medium mb-2">
              What do you want to call this rule? *
            </label>
            <input
              type="text"
              className="w-full border border-gray-300 rounded py-2 px-3"
              placeholder="Name this rule"
            />
          </div>

          {/* Conditions */}
          <div className="mb-4">
            <label className="block text-sm font-medium mb-2">
              and include the following:
            </label>
            {conditions.map((condition, index) => (
              <div key={index} className="flex items-center space-x-2 mb-2">
                <select
                  value={condition.field}
                  onChange={(e) =>
                    handleConditionChange(index, "field", e.target.value)
                  }
                  className="w-1/3 border border-gray-300 rounded py-2 px-3"
                >
                  <option value="Description">Description</option>
                  <option value="Amount">Amount</option>
                </select>
                <select
                  value={condition.condition}
                  onChange={(e) =>
                    handleConditionChange(index, "condition", e.target.value)
                  }
                  className="w-1/3 border border-gray-300 rounded py-2 px-3"
                >
                  <option value="Contains">Contains</option>
                  <option value="Does not contain">Does not contain</option>
                </select>
                <input
                  type="text"
                  value={condition.value}
                  onChange={(e) =>
                    handleConditionChange(index, "value", e.target.value)
                  }
                  className="w-1/3 border border-gray-300 rounded py-2 px-3"
                  placeholder="Enter text"
                />
                <button
                  onClick={() => handleDeleteCondition(index)}
                  className="text-red-500 hover:text-red-700"
                >
                  <FaTrash />
                </button>
              </div>
            ))}
            <button
              className="text-blue-500 text-sm mt-2 hover:underline"
              onClick={handleAddCondition}
            >
              + Add a condition
            </button>
          </div>

          {/* Auto Add Toggle */}
          <div className="mb-4 flex items-center">
            <span className="text-sm font-medium mr-4">
              Automatically confirm transactions this rule applies to
            </span>
            <input type="checkbox" className="h-5 w-5" />
          </div>

          {/* Actions */}
          <div className="flex justify-between">
            <button
              className="bg-gray-300 text-black py-2 px-4 rounded"
              onClick={onClose}
            >
              Cancel
            </button>
            <button className="bg-green-500 text-white py-2 px-4 rounded">
              Save
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewRulePopup;
