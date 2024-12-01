import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaUpload } from "react-icons/fa";

const ImportCustomers = () => {
  const navigate = useNavigate();
  const [file, setFile] = useState(null);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleImport = () => {
    if (file) {
      alert(`File "${file.name}" imported successfully!`);
      setFile(null);
    } else {
      alert("Please select a file to import.");
    }
  };

  return (
    <div className="fixed inset-0 bg-gray-900 bg-opacity-50 flex justify-end">
      {/* Right-side Popup */}
      <div className="bg-white w-full md:w-1/3 h-full shadow-lg flex flex-col">
        {/* Popup Header */}
        <div className="flex justify-between items-center p-4 border-b">
          <h2 className="text-lg font-bold">Import Customers</h2>
          <button
            className="text-gray-500 hover:text-gray-800"
            onClick={() => navigate("/cutomLeads?tab=custOverview")}
          >
            X
          </button>
        </div>

        {/* Import Content */}
        <div className="flex-1 overflow-y-auto p-4">
          <p className="mb-4 text-gray-700">
            Upload a file to import customer data. Supported formats: CSV, Excel.
          </p>
          <div className="flex flex-col items-center gap-4">
            <label className="flex items-center gap-2 cursor-pointer bg-blue-500 text-white px-4 py-2 rounded">
              <FaUpload />
              <span>Choose File</span>
              <input
                type="file"
                className="hidden"
                accept=".csv, .xls, .xlsx"
                onChange={handleFileChange}
              />
            </label>
            {file && (
              <div className="text-gray-700">
                Selected File: <strong>{file.name}</strong>
              </div>
            )}
            <button
              className="bg-green-500 text-white px-4 py-2 rounded"
              onClick={handleImport}
            >
              Import
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImportCustomers;
