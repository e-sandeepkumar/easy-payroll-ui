import React, { useState } from 'react';
import ManageReportPopup from "./ManageReportPopup";

const ManagementReports = () => {
  const reports = [
    {
      name: 'Company Overview',
      type: 'POMMALA SERVICE REPORT',
      createdBy: 'Pommala Service',
      lastModified: '2 days ago',
      reportPeriod: 'This year',
    },
    {
      name: 'Sales Performance',
      type: 'POMMALA SERVICE REPORT',
      createdBy: 'Pommala Service',
      lastModified: '1 week ago',
      reportPeriod: 'This year',
    },
    {
      name: 'Expenses Performance',
      type: 'POMMALA SERVICE REPORT',
      createdBy: 'Pommala Service',
      lastModified: '3 weeks ago',
      reportPeriod: 'This year',
    },
  ];
  const openPopup = () => setIsPopupOpen(true);
  const closePopup = () => setIsPopupOpen(false);
  const [isPopupOpen, setIsPopupOpen] = useState(false);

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

      <div className="overflow-x-auto">
        <table className="table-auto w-full border-collapse">
          <thead>
            <tr className="text-left text-sm text-gray-500 border-b">
              <th className="px-4 py-2">NAME</th>
              <th className="px-4 py-2">CREATED BY</th>
              <th className="px-4 py-2">LAST MODIFIED</th>
              <th className="px-4 py-2">REPORT PERIOD</th>
              <th className="px-4 py-2">ACTION</th>
            </tr>
          </thead>
          <tbody>
            {reports.map((report, index) => (
              <tr key={index} className="hover:bg-gray-50">
                <td className="px-4 py-2">
                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-medium text-gray-700">{report.name}</span>
                    <span className="bg-blue-100 text-blue-600 px-2 py-1 text-xs rounded">
                      {report.type}
                    </span>
                  </div>
                </td>
                <td className="px-4 py-2 text-sm text-gray-700">{report.createdBy}</td>
                <td className="px-4 py-2 text-sm text-gray-700">{report.lastModified}</td>
                <td className="px-4 py-2">
                  <select className="text-sm border border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring focus:ring-green-200">
                    <option value="This year">{report.reportPeriod}</option>
                    <option value="Last year">Last year</option>
                    <option value="Last month">Last month</option>
                  </select>
                </td>
                <td className="px-4 py-2">
                  <div className="flex items-center space-x-2">
                    <button className="text-blue-500 hover:underline">Preview</button>
                    <button className="text-gray-500 hover:text-gray-700 focus:outline-none">
                      ▼
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* Popup */}
      {isPopupOpen && <ManageReportPopup onClose={closePopup} />}
    </div>
  );
};

export default ManagementReports;
