import React from 'react';
import { FaTimes } from 'react-icons/fa';

const PreviewPopup = ({ reportData, onClose }) => {
  return (
    <div className="fixed inset-0 bg-gray-800 bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white w-4/5 h-4/5 overflow-auto rounded-md shadow-lg relative">
        {/* Close Icon */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
        >
          <FaTimes size={20} />
        </button>

        <div className="p-6">
          <h2 className="text-xl font-bold mb-4">Preview Report</h2>
          <p>
            <strong>Name:</strong> {reportData.name}
          </p>
          <p>
            <strong>Subtitle:</strong> {reportData.subtitle}
          </p>
          <p>
            <strong>Report Period:</strong> {reportData.reportPeriod}
          </p>
          <p>
            <strong>Prepared On:</strong> {reportData.preparedOn}
          </p>
          <p>
            <strong>Prepared By:</strong> {reportData.preparedBy}
          </p>
        </div>
      </div>
    </div>
  );
};

export default PreviewPopup;
