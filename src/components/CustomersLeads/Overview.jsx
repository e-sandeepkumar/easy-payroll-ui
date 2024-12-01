import React from "react";
import { useNavigate } from "react-router-dom";
import { FaUserPlus, FaFileInvoice, FaUserFriends, FaDownload } from "react-icons/fa";

const Overview = () => {
    const navigate = useNavigate();
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {/* Overdue Invoices */}
      <div className="bg-white p-4 rounded shadow">
        <h2 className="text-lg font-bold mb-2">Overdue Invoices</h2>
        <p className="text-2xl font-bold text-gray-800">$2,095.50</p>
        <table className="table-auto w-full mt-4 text-left">
          <thead>
            <tr>
              <th className="py-2">Client</th>
              <th className="py-2">Date</th>
              <th className="py-2">Amount</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="py-1">Red Rock Diner</td>
              <td className="py-1 text-gray-500">9/26/24</td>
              <td className="py-1 text-red-500">$155.00</td>
            </tr>
            <tr>
              <td className="py-1">Kookies by Kathy</td>
              <td className="py-1 text-gray-500">10/16/24</td>
              <td className="py-1 text-red-500">$75.00</td>
            </tr>
            <tr>
              <td className="py-1">Bill's Windsurf Shop</td>
              <td className="py-1 text-gray-500">10/17/24</td>
              <td className="py-1 text-red-500">$85.00</td>
            </tr>
          </tbody>
        </table>
        <a
          href="#"
          className="mt-4 inline-block text-blue-500 hover:underline"
        >
          View invoices
        </a>
      </div>

      {/* Open Estimates */}
      <div className="bg-white p-4 rounded shadow">
        <h2 className="text-lg font-bold mb-2">Open Estimates</h2>
        <p className="text-gray-500">You have no open estimates.</p>
        <button className="mt-4 bg-green-500 text-white py-2 px-4 rounded">
          Create an estimate
        </button>
      </div>

      {/* Shortcuts */}
      <div className="bg-white p-4 rounded shadow">
        <h2 className="text-lg font-bold mb-2">Shortcuts</h2>
        <div className="grid grid-cols-2 gap-4 text-center">
          <div className="flex flex-col items-center"
            onClick={() => navigate("/new-customer")}
          >
            <FaUserPlus className="text-2xl text-gray-600" />
            <span className="text-sm mt-1">New Customer</span>
          </div>
          <div className="flex flex-col items-center"
            onClick={() => navigate("/import-customers")}
          >
            <FaDownload className="text-2xl text-gray-600" />
            <span className="text-sm mt-1">Import Customers</span>
          </div>
          <div className="flex flex-col items-center">
            <FaUserFriends className="text-2xl text-gray-600" />
            <span className="text-sm mt-1">View Customers</span>
          </div>
          <div className="flex flex-col items-center">
            <FaFileInvoice className="text-2xl text-gray-600" />
            <span className="text-sm mt-1">Create Invoice</span>
          </div>
        </div>
      </div>

      {/* Inbox */}
      <div className="bg-white p-4 rounded shadow col-span-2 lg:col-span-1">
        <h2 className="text-lg font-bold mb-2">Inbox</h2>
        <p>0 messages</p>
        <button className="mt-4 bg-blue-500 text-white py-2 px-4 rounded">
          Message your customers
        </button>
      </div>

      {/* Pipeline (Beta) */}
      <div className="bg-white p-4 rounded shadow col-span-2">
        <div className="flex justify-between items-center">
          <h2 className="text-lg font-bold mb-2">Pipeline <span className="text-green-500">Beta</span></h2>
          <select className="text-gray-700 border rounded py-1 px-2">
            <option>Pipeline Name</option>
          </select>
        </div>
        <p className="text-gray-500">Total open jobs: 0</p>
        <div className="bg-gray-200 h-4 w-full rounded mt-2">
          <div className="bg-blue-500 h-4 rounded" style={{ width: "0%" }} />
        </div>
        <ul className="mt-4 text-left text-sm">
          <li className="flex justify-between py-1">
            <span>Leads</span>
            <span>0</span>
          </li>
          <li className="flex justify-between py-1">
            <span>Prospects</span>
            <span>0</span>
          </li>
          <li className="flex justify-between py-1">
            <span>In Progress</span>
            <span>0</span>
          </li>
          <li className="flex justify-between py-1">
            <span>Done</span>
            <span>0</span>
          </li>
        </ul>
        <a
          href="#"
          className="mt-4 inline-block text-blue-500 hover:underline"
        >
          Organize your customers
        </a>
      </div>
    </div>
  );
};

export default Overview;
