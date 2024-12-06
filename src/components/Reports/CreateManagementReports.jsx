import React, { useState } from 'react';
import ManageReportPopup from './ManageReportPopup';

const CreateManagementReports = () => {
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  const openPopup = () => setIsPopupOpen(true);
  const closePopup = () => setIsPopupOpen(false);

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-xl font-semibold">Management Reports</h1>
        <button
          onClick={openPopup}
          className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
        >
          Create management report
        </button>
      </div>

      {/* Table of reports */}
      {/* Add your table logic here */}

      {/* Popup */}
      {isPopupOpen && <ManageReportPopup onClose={closePopup} />}
    </div>
  );
};

export default CreateManagementReports;
