import React from "react";
import { useNavigate } from "react-router-dom";

const ImportInvoicesPage = () => {
  const navigate = useNavigate();

  return (
    <div className="fixed inset-0 bg-gray-100 p-8 overflow-auto">
      {/* Close Button */}
      <button
        onClick={() => navigate("/sales?tab=invoice")}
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
      <div className="bg-gray-50 h-screen w-full p-6">
        {/* Header */}
        <div className="flex justify-between items-center border-b pb-4 mb-6">
          <h2 className="text-xl font-bold">Import invoices</h2>
        </div>

        {/* Content */}
        <div className="flex">
          {/* Steps Sidebar */}
          <div className="flex flex-col items-center mr-6">
            {/* Step 1 */}
            <div className="flex flex-col items-center">
              <div className="w-6 h-6 rounded-full bg-green-500 text-white flex items-center justify-center font-bold">
                1
              </div>
              <span className="text-sm mt-1">Upload</span>
            </div>
            <div className="h-16 w-px bg-gray-300"></div>
            {/* Step 2 */}
            <div className="flex flex-col items-center">
              <div className="w-6 h-6 rounded-full bg-gray-300 text-gray-600 flex items-center justify-center">
                2
              </div>
              <span className="text-sm mt-1">Map Fields</span>
            </div>
            <div className="h-16 w-px bg-gray-300"></div>
            {/* Step 3 */}
            <div className="flex flex-col items-center">
              <div className="w-6 h-6 rounded-full bg-gray-300 text-gray-600 flex items-center justify-center">
                3
              </div>
              <span className="text-sm mt-1">Import</span>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-grow bg-white p-6 rounded shadow-md">
            {/* Heading */}
            <h3 className="font-semibold text-lg mb-4">First time importing invoices?</h3>
            <p className="text-sm text-gray-600 mb-4">
              Learn how to set up your CSV file.{" "}
              <a href="#" className="text-blue-500 underline">
                Download import guide
              </a>
            </p>

            {/* Instructions */}
            <ul className="list-disc ml-6 text-sm text-gray-600 mb-4">
              <li>
                Start with a template.{" "}
                <a href="#" className="text-blue-500 underline">
                  Download sample CSV
                </a>
              </li>
              <li>Before you upload, add new products and services to QuickBooks.</li>
              <li>Your CSV can't have more than 1000 rows, but you can upload multiple CSV files.</li>
            </ul>

            {/* Upload Section */}
            <div className="mb-6">
              <label className="block text-gray-700 font-medium mb-2">Upload your CSV file</label>
              <div className="flex items-center space-x-4">
                <input
                  type="text"
                  placeholder="Select CSV"
                  className="border border-gray-300 p-2 rounded flex-grow"
                />
                <button className="bg-gray-300 px-4 py-2 rounded text-sm">Browse</button>
              </div>
              <div className="mt-4">
                <input type="checkbox" id="addCustomers" />
                <label htmlFor="addCustomers" className="ml-2 text-sm text-gray-600">
                  Add new customers to QuickBooks.
                </label>
              </div>
            </div>

            {/* Next Button */}
            <button className="bg-green-600 text-white px-6 py-2 rounded font-medium">
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImportInvoicesPage;
