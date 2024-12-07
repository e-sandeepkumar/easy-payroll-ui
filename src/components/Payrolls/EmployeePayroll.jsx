import React, { useState } from "react";
import { FaFileAlt, FaMoneyCheckAlt, FaUniversity } from "react-icons/fa";
import { AiOutlineArrowRight } from "react-icons/ai";
import { FiSettings } from "react-icons/fi";
import { Link } from "react-router-dom";

const EmployeePayroll = () => {
  // Initial employee data
  const [employees, setEmployees] = useState([
    { name: "Emily Platt", email: "-", phone: "-", status: "Active" },
    { name: "John Johnson", email: "-", phone: "540-555-9645", status: "Active" },
    { name: "Sarah Connor", email: "sarah@example.com", phone: "540-555-1234", status: "Inactive" },
    { name: "Mark Smith", email: "mark@example.com", phone: "540-555-5678", status: "Inactive" },
  ]);

  const [filter, setFilter] = useState("All Employees");
  const [searchTerm, setSearchTerm] = useState("");
  const [visibleColumns, setVisibleColumns] = useState({
    name: true,
    email: true,
    phone: true,
    status: true,
  });
  const [showDropdown, setShowDropdown] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [newEmployee, setNewEmployee] = useState({
    name: "",
    email: "",
    phone: "",
    status: "Active",
  });

  // Filter and search logic
  const filteredEmployees = employees.filter((employee) => {
    const matchesFilter = filter === "All Employees" || employee.status === filter;
    const matchesSearch =
      employee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      employee.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      employee.phone.includes(searchTerm);
    return matchesFilter && matchesSearch;
  });

  // Toggle column visibility
  const toggleColumn = (column) => {
    setVisibleColumns((prev) => ({
      ...prev,
      [column]: !prev[column],
    }));
  };

  // Add a new employee
  const handleAddEmployee = () => {
    setEmployees([...employees, newEmployee]);
    setShowModal(false);
    setNewEmployee({ name: "", email: "", phone: "", status: "Active" });
  };

  return (
    <div className="font-sans bg-gray-50 min-h-screen">
      {/* Hero Section */}
      <div className="bg-gray-100 p-6 flex justify-between items-center">
        <div className="flex items-center space-x-6">
          <div className="text-center">
            <FaFileAlt className="text-green-500 text-4xl mx-auto" />
            <p className="mt-2">Set up payroll</p>
          </div>
          <AiOutlineArrowRight className="text-gray-500 text-2xl" />
          <div className="text-center">
            <FaMoneyCheckAlt className="text-green-500 text-4xl mx-auto" />
            <p className="mt-2">Create paychecks in minutes</p>
          </div>
          <AiOutlineArrowRight className="text-gray-500 text-2xl" />
          <div className="text-center">
            <FaUniversity className="text-green-500 text-4xl mx-auto" />
            <p className="mt-2">Get payroll taxes done</p>
          </div>
        </div>
        <div className="flex flex-col items-start">
          <h3 className="text-lg font-bold mb-2">Need to pay your employees?</h3>
          <button className="bg-green-500 text-white px-4 py-2 rounded">
            Get Started
          </button>
          <p className="mt-2 text-sm">Questions? Call 844-832-2909</p>
        </div>
      </div>

      {/* Employee List */}
      <div className="p-6">
        <div className="flex justify-between items-center mb-4 relative">
          {/* Search Input */}
          <input
            type="text"
            placeholder="Find an employee"
            className="border p-2 rounded w-1/3"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          {/* Filter Dropdown */}
          <select
            className="border p-2 rounded"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option>All Employees</option>
            <option>Active</option>
            <option>Inactive</option>
          </select>

          {/* Add Employee and Settings */}
          <div className="flex items-center space-x-4">
            <button
              className="bg-green-500 text-white px-4 py-2 rounded"
              onClick={() => setShowModal(true)}
            >
              Add an Employee
            </button>
            <div className="relative">
              <FiSettings
                className="text-gray-500 text-2xl cursor-pointer"
                onClick={() => setShowDropdown(!showDropdown)}
              />
              {showDropdown && (
                <div className="absolute right-0 mt-2 w-48 bg-white shadow-md border rounded p-4 z-10">
                  <h3 className="text-sm font-bold mb-2">Toggle Columns</h3>
                  {Object.keys(visibleColumns).map((column) => (
                    <div key={column} className="flex items-center mb-2">
                      <input
                        type="checkbox"
                        id={column}
                        checked={visibleColumns[column]}
                        onChange={() => toggleColumn(column)}
                        className="mr-2"
                      />
                      <label htmlFor={column} className="capitalize">
                        {column}
                      </label>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Employee Table */}
        <table className="table-auto w-full border bg-white shadow-md">
          <thead>
            <tr className="text-left border-b bg-gray-200">
              {visibleColumns.name && <th className="px-4 py-2">Display Name</th>}
              {visibleColumns.email && <th className="px-4 py-2">Email Address</th>}
              {visibleColumns.phone && <th className="px-4 py-2">Phone Number</th>}
              {visibleColumns.status && <th className="px-4 py-2">Status</th>}
            </tr>
          </thead>
          <tbody>
            {filteredEmployees.map((emp, index) => (
              <tr key={index} className="border-b">
                {visibleColumns.name && <td className="px-4 py-2">
                    <Link to={`/profile/${index}`} className="text-blue-500 hover:underline">
                      {emp.name}
                    </Link></td>}
                {visibleColumns.email && <td className="px-4 py-2">{emp.email}</td>}
                {visibleColumns.phone && <td className="px-4 py-2">{emp.phone}</td>}
                {visibleColumns.status && <td className="px-4 py-2">{emp.status}</td>}
              </tr>
            ))}
          </tbody>
        </table>

        {/* No Results Message */}
        {filteredEmployees.length === 0 && (
          <p className="text-center text-gray-500 mt-4">No employees found.</p>
        )}
      </div>

      {/* Add Employee Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-10">
          <div className="bg-white w-1/3 rounded shadow-lg p-6 relative">
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-2 right-2 text-gray-400 hover:text-gray-600"
            >
              ✕
            </button>
            <h2 className="text-xl font-bold mb-4">Who's your new team member?</h2>
            <div className="grid grid-cols-1 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium">Name *</label>
                <input
                  type="text"
                  name="name"
                  value={newEmployee.name}
                  onChange={(e) => setNewEmployee({ ...newEmployee, name: e.target.value })}
                  className="border p-2 w-full rounded"
                  placeholder="Full Name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium">Email</label>
                <input
                  type="email"
                  name="email"
                  value={newEmployee.email}
                  onChange={(e) => setNewEmployee({ ...newEmployee, email: e.target.value })}
                  className="border p-2 w-full rounded"
                  placeholder="Email"
                />
              </div>
              <div>
                <label className="block text-sm font-medium">Phone</label>
                <input
                  type="text"
                  name="phone"
                  value={newEmployee.phone}
                  onChange={(e) => setNewEmployee({ ...newEmployee, phone: e.target.value })}
                  className="border p-2 w-full rounded"
                  placeholder="Phone Number"
                />
              </div>
              <div>
                <label className="block text-sm font-medium">Status</label>
                <select
                  name="status"
                  value={newEmployee.status}
                  onChange={(e) => setNewEmployee({ ...newEmployee, status: e.target.value })}
                  className="border p-2 w-full rounded"
                >
                  <option>Active</option>
                  <option>Inactive</option>
                </select>
              </div>
            </div>
            <button
              onClick={handleAddEmployee}
              className="bg-green-500 text-white px-4 py-2 rounded w-full"
            >
              Add employee
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default EmployeePayroll;
