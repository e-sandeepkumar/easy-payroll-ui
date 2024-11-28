import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import ImportInvoicesPage from "./ImportInvoicesPage";

const InvoicePage = () => {
  const [isCreateInvoiceOpen, setIsCreateInvoiceOpen] = useState(false); // Dropdown visibility state for "Create Invoice"
  const [selectedInvoices, setSelectedInvoices] = useState([]);

  const toggleCreateInvoiceDropdown = () => {
    setIsCreateInvoiceOpen(!isCreateInvoiceOpen);
  };
const navigate = useNavigate();
    const handleDropdownClick = (option) => {

    switch (option) {
      case "Create invoice":
          navigate(`/popup/importInvoicePage`);
          break;
      default:
        console.log(`Unknown action for ${option}`);
    }
  };

  return (
    <div className="p-4 space-y-4">
      {/* Progress Bars Section */}
      <div className="flex justify-between items-center">
        <div className="flex space-x-6">
          <div className="flex flex-col items-center">
            <div className="font-bold text-xl">$5,281.52 Unpaid</div>
            <div className="text-sm text-gray-500">Last 365 days</div>
            <div className="flex w-full h-3 mt-2">
              <div className="bg-orange-500" style={{ width: "30%" }}></div>
              <div className="bg-gray-300 flex-grow"></div>
            </div>
            <div className="text-orange-500 font-semibold mt-1">$1,525.50 Overdue</div>
          </div>
          <div className="flex flex-col items-center">
            <div className="font-bold text-xl">$3,756.02 Not due yet</div>
            <div className="text-sm text-gray-500">Last 365 days</div>
            <div className="flex w-full h-3 mt-2">
              <div className="bg-green-400" style={{ width: "50%" }}></div>
              <div className="bg-green-500 flex-grow"></div>
            </div>
            <div className="text-green-500 font-semibold mt-1">$1,629.70 Deposited</div>
          </div>
        </div>

        {/* Create Invoice Dropdown */}
        <div className="relative">
          <button
            onClick={toggleCreateInvoiceDropdown}
            className="bg-green-600 text-white px-4 py-2 rounded flex items-center space-x-2"
          >
            <span>Create invoice</span>
            <span>▼</span>
          </button>
          {isCreateInvoiceOpen && (
            <div className="absolute right-0 mt-2 w-40 bg-white border rounded shadow z-10">
              <ul>
                <li
                  className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                  onClick={() => handleDropdownClick("Create invoice") }
                >
                  Import invoices
                </li>
              </ul>
            </div>
          )}
        </div>
      </div>

      {/* Filters Section */}
      <div className="flex items-center justify-between">
        {/* Batch Actions Dropdown */}
        <div className="flex items-center space-x-4">
          <div className="relative">
            <button
              className={`border px-4 py-2 rounded bg-gray-300 text-gray-500 pointer-events-none`}
            >
              Batch actions
            </button>
          </div>

          {/* Status Dropdown */}
          <select className="border border-gray-300 p-2 rounded">
            <option value="All">All</option>
            <option value="Need Attention">Need Attention</option>
            <option value="Unpaid">Unpaid</option>
            <option value="Paid">Paid</option>
          </select>

          {/* Date Dropdown */}
          <select className="border border-gray-300 p-2 rounded">
            <option>Last 12 months</option>
            <option>Last 30 days</option>
          </select>
        </div>
      </div>

      {/* Invoices Table */}
      <table className="w-full border">
        <thead>
          <tr className="bg-gray-100 text-left">
            <th className="p-2">
              <input type="checkbox" />
            </th>
            <th className="p-2">DATE</th>
            <th className="p-2">NO.</th>
            <th className="p-2">CUSTOMER</th>
            <th className="p-2">AMOUNT</th>
            <th className="p-2">STATUS</th>
            <th className="p-2">ACTION</th>
          </tr>
        </thead>
        <tbody>
          {/* Sample data rows */}
          <tr className="border-t">
            <td className="p-2">
              <input type="checkbox" />
            </td>
            <td className="p-2">10/18/24</td>
            <td className="p-2">1012</td>
            <td className="p-2">Shara Barnett</td>
            <td className="p-2">$274.50</td>
            <td className="p-2 text-orange-500">Overdue 11 days</td>
            <td className="p-2">
              <button className="text-blue-600 hover:underline">Edit</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};


export default InvoicePage;
