import React, { useState, useEffect, useRef } from 'react';
import { FaTimes } from 'react-icons/fa';
import PreviewPopup from './PreviewPopup';

const ManageReportPopup = ({ onClose }) => {
  const [activeSlide, setActiveSlide] = useState('Cover Page'); // Track active slide
  const [reportData, setReportData] = useState({
    name: 'Management Report',
    subtitle: '{Company name}',
    reportPeriod: 'For the period ended {Report end date}',
    preparedOn: new Date().toISOString().split('T')[0],
    preparedBy: 'Craig Carlson',
    tableOfContents: '',
    preliminaryPages: '',
    reportsAndCharts: '',
    endNotes: '',
  });

  const [isDropdownOpen, setIsDropdownOpen] = useState(false); // Dropdown state
  const dropdownRef = useRef(); // Ref for dropdown
  const [showPreview, setShowPreview] = useState(false); // State to toggle preview popup

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
    };
  }, []);

  const handleInputChange = (field, value) => {
    setReportData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };
  // Save as PDF
    const handleSaveAsPDF = () => {
      const doc = new jsPDF();
      doc.text(`Management Report: ${reportData.name}`, 10, 10);
      doc.text(`Subtitle: ${reportData.subtitle}`, 10, 20);
      doc.text(`Report Period: ${reportData.reportPeriod}`, 10, 30);
      doc.text(`Prepared On: ${reportData.preparedOn}`, 10, 40);
      doc.text(`Prepared By: ${reportData.preparedBy}`, 10, 50);
      doc.save('ManagementReport.pdf');
    };
// Send via Email
  const handleSendEmail = () => {
    const emailSubject = encodeURIComponent('Management Report');
    const emailBody = encodeURIComponent(`
      Please find the attached Management Report.\n\n
      Name: ${reportData.name}\n
      Subtitle: ${reportData.subtitle}\n
      Report Period: ${reportData.reportPeriod}\n
      Prepared On: ${reportData.preparedOn}\n
      Prepared By: ${reportData.preparedBy}
    `);
    window.location.href = `mailto:?subject=${emailSubject}&body=${emailBody}`;
  };

// Export to CSV or Excel-like file
  const handleExportToCSV = (extension = 'csv') => {
    const rows = [
      ['Field', 'Value'],
      ['Name', reportData.name],
      ['Subtitle', reportData.subtitle],
      ['Report Period', reportData.reportPeriod],
      ['Prepared On', reportData.preparedOn],
      ['Prepared By', reportData.preparedBy],
    ];
    const csvContent = rows.map((row) => row.join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.setAttribute('download', `ManagementReport.${extension}`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const renderFields = () => {
    switch (activeSlide) {
      case 'Cover Page':
        return (
          <div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Management report name
              </label>
              <input
                type="text"
                value={reportData.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring focus:ring-green-200"
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Subtitle
              </label>
              <input
                type="text"
                value={reportData.subtitle}
                onChange={(e) => handleInputChange('subtitle', e.target.value)}
                className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring focus:ring-green-200"
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Report period
              </label>
              <input
                type="text"
                value={reportData.reportPeriod}
                onChange={(e) => handleInputChange('reportPeriod', e.target.value)}
                className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring focus:ring-green-200"
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Prepared on
              </label>
              <input
                type="date"
                value={reportData.preparedOn}
                onChange={(e) => handleInputChange('preparedOn', e.target.value)}
                className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring focus:ring-green-200"
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Prepared by
              </label>
              <input
                type="text"
                value={reportData.preparedBy}
                onChange={(e) => handleInputChange('preparedBy', e.target.value)}
                className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring focus:ring-green-200"
              />
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  const renderPreview = () => {
    if (activeSlide !== 'Cover Page') return null;
    return (
      <div className="w-full lg:w-2/5 relative p-4">
        <h2 className="text-lg font-semibold mb-4">Preview</h2>
        <div className="border border-gray-300 p-4 rounded">
          <h1 className="text-xl font-bold">{reportData.name}</h1>
          <p className="text-sm text-gray-500">{reportData.subtitle}</p>
          <p className="text-sm text-gray-500">{reportData.reportPeriod}</p>
          <p className="text-sm text-gray-700">
            <strong>Prepared on:</strong> {reportData.preparedOn}
          </p>
          <p className="text-sm text-gray-700">
            <strong>Prepared by:</strong> {reportData.preparedBy}
          </p>
        </div>
      </div>
    );
  };

  return (
    <div className="fixed inset-0 bg-gray-800 bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white w-11/12 lg:w-4/5 h-5/6 overflow-hidden rounded-md shadow-lg flex flex-col relative">
        {/* Close Icon */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 z-50"
        >
          <FaTimes size={20} />
        </button>

        {/* Top Content */}
        <div className="flex flex-1 overflow-y-auto">
          {/* Left-Side Navigation */}
          <div className="w-full lg:w-1/4 bg-gray-100 border-r">
            {['Cover Page', 'Table of Contents', 'Preliminary Pages', 'Reports and Charts', 'End Notes'].map(
              (slide) => (
                <button
                  key={slide}
                  onClick={() => setActiveSlide(slide)}
                  className={`w-full px-4 py-2 text-left text-sm font-medium ${
                    activeSlide === slide ? 'bg-green-200 text-green-700' : 'hover:bg-gray-200'
                  }`}
                >
                  {slide}
                </button>
              )
            )}
          </div>

          {/* Right Section */}
          <div className={`${activeSlide === 'Cover Page' ? 'w-full lg:w-1/3' : 'w-full lg:w-3/4'} p-4`}>
            {renderFields()}
          </div>

          {/* Preview Section (only for Cover Page) */}
          {renderPreview()}
        </div>

        {/* Bottom Actions */}
        <div className="border-t bg-gray-50 p-4 flex justify-between items-center">
          <button
            onClick={onClose}
            className="bg-gray-200 text-gray-700 px-4 py-2 rounded hover:bg-gray-300"
          >
            Close
          </button>

          <div className="flex items-center space-x-4">
            <button
             onClick={() => setShowPreview(true)}
             className="text-gray-700 hover:underline">Preview</button>
            <button className="text-gray-700 hover:underline">More options</button>

            {/* Save and Save & Close Button with Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setIsDropdownOpen((prev) => !prev)}
                className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 flex items-center"
              >
                Save and Close
                <span className="ml-2">▲</span>
              </button>
              {isDropdownOpen && (
                <div className="absolute bottom-full right-0 mb-2 w-48 bg-white border border-gray-300 rounded shadow-lg z-50">
                  <button
                    onClick={handleSaveAsPDF}
                    className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                    Save
                  </button>
                  <button
                    onClick={handleSendEmail}
                    className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                    Send
                  </button>
                  <button
                    onClick={() => handleExportToCSV('xls')}
                    className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                    Export as Excel
                  </button>
                  <button
                    onClick={() => handleExportToCSV('csv')}
                    className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                    Export as Docx
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
        {/* Preview Popup */}
        {showPreview && (
          <PreviewPopup
            reportData={reportData}
            onClose={() => setShowPreview(false)} // Close Preview Popup
          />
        )}
      </div>
    </div>
  );
};

export default ManageReportPopup;
