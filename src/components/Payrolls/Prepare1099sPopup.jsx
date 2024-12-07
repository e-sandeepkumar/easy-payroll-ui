import React from "react";

const Prepare1099sPopup = ({ onClose }) => {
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
        <h1 className="text-2xl font-bold mb-4">File 1099s</h1>

        {/* Warning Section */}
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-6 relative">
          <strong>Verify your Legal Company Name and Tax-ID below before filing 1099s</strong>
          <p className="text-sm">
            Make sure that your Legal Company Name and Tax-ID info below matches exactly what the
            IRS has on record before filing your 1099 forms. Mismatches may lead to rejected forms.
          </p>
        </div>

        {/* Instructions */}
        <h2 className="text-lg font-bold mb-4">File 1099s with a head start</h2>
        <p className="text-sm text-gray-700 mb-6">
          Let’s wrap up your 1099-MISC and 1099-NEC forms. You’ll have the option to print and mail
          the forms or have us file online with the IRS and send digital and paper copies to your
          contractors and vendors.
        </p>
        <ul className="text-sm text-gray-700 mb-6">
          <li>
            <strong>January 1 – May 6:</strong> Online filing is available
          </li>
          <li>
            <strong>January 15:</strong> Last day for early bird discount
          </li>
          <li>
            <strong>January 28 at 5 PM PST:</strong> Last day to send taxpayer copies on time
          </li>
        </ul>
        <a href="#" className="text-blue-600 hover:underline text-sm">
          How to prep 1099s
        </a>

        {/* Error Message */}
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mt-6">
          <p>
            <strong>This info is required to fill 1099s.</strong>
          </p>
        </div>

        {/* Company Info Section */}
        <div className="border-t border-gray-300 mt-6 pt-4">
          <h3 className="text-lg font-bold mb-4">Company Info</h3>
          <div className="flex justify-between items-center">
            <div>
              <p className="text-sm text-gray-700">Company legal name</p>
              <p className="text-sm text-gray-900 font-medium">
                Craig's Design and Landscaping Services
              </p>
            </div>
            <button className="text-blue-600 hover:underline text-sm">Edit</button>
          </div>
          <div className="flex justify-between items-center mt-4">
            <div>
              <p className="text-sm text-gray-700">Email</p>
              <p className="text-sm text-gray-900 font-medium">noreply@quickbooks.com</p>
            </div>
            <button className="text-blue-600 hover:underline text-sm">Edit</button>
          </div>
          <div className="flex justify-between items-center mt-4">
            <div>
              <p className="text-sm text-gray-700">Business Address</p>
              <p className="text-sm text-gray-900 font-medium">
                123 Sierra Way, San Pablo, CA, 87999
              </p>
            </div>
            <button className="text-blue-600 hover:underline text-sm">Edit</button>
          </div>
        </div>

        {/* Tax Identification Section */}
        <div className="border-t border-gray-300 mt-6 pt-4">
          <h3 className="text-lg font-bold mb-4">Tax identification number</h3>
          <div className="flex justify-between items-center">
            <p className="text-sm text-gray-700">SSN/EIN</p>
            <button className="text-blue-600 hover:underline text-sm">Edit</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Prepare1099sPopup;
