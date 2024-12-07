import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

const EmployeeProfile = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // Example static data; replace with API fetch or context for dynamic data
  const employees = [
    {
      id: 0,
      name: "Emily Platt",
      email: "-",
      phone: "-",
      status: "Active",
      preferredName: "Emily",
      birthDate: "-",
      gender: "-",
      hireDate: "-",
      manager: "-",
      department: "-",
      jobTitle: "-",
      billingRate: "-",
      emergencyContact: "John Doe",
      emergencyPhone: "540-555-1234",
    },
    // Add other employees here...
    {
          id: 1,
          name: "John Johnson",
          email: "-",
          phone: "-",
          status: "Active",
          preferredName: "John",
          birthDate: "-",
          gender: "-",
          hireDate: "-",
          manager: "-",
          department: "-",
          jobTitle: "-",
          billingRate: "-",
          emergencyContact: "Doe",
          emergencyPhone: "540-555-1234",
        },
    {
          id: 2,
          name: "Sarah Connor",
          email: "sarah@example.com",
          phone: "540-555-1234",
          status: "Inactive",
          preferredName: "Sarah",
          birthDate: "-",
          gender: "-",
          hireDate: "-",
          manager: "-",
          department: "-",
          jobTitle: "-",
          billingRate: "-",
          emergencyContact: "John",
          emergencyPhone: "540-555-1234",
        },
    {
          id: 3,
          name: "Mark Smith",
          email: "mark@example.com",
          phone: "540-555-5678",
          status: "Inactive",
          preferredName: "Mark",
          birthDate: "-",
          gender: "-",
          hireDate: "-",
          manager: "-",
          department: "-",
          jobTitle: "-",
          billingRate: "-",
          emergencyContact: "John Doe",
          emergencyPhone: "540-555-1234",
        },
  ];

  const employee = employees.find((emp) => emp.id === parseInt(id));

  // Editable state for each section
  const [editableSections, setEditableSections] = useState({
    personalInfo: false,
    employmentDetails: false,
    emergencyContact: false,
  });

  // Editable fields state
  const [formData, setFormData] = useState(employee);

  if (!employee) {
    return <div>Employee not found</div>;
  }

  // Toggle edit mode for a section
  const toggleEdit = (section) => {
    setEditableSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <div className="p-6">
      <button
        onClick={() => navigate(-1)}
        className="mb-4 text-blue-500 hover:underline"
      >
        Back to List
      </button>
      <h1 className="text-2xl font-bold mb-6">{employee.name}</h1>

      <div className="grid gap-6">
        {/* Personal Info Section */}
        <div className="border rounded p-4 relative">
          <h2 className="text-lg font-bold mb-2">Personal Info</h2>
          <button
            onClick={() => toggleEdit("personalInfo")}
            className="absolute top-4 right-4 text-blue-500 hover:underline"
          >
            {editableSections.personalInfo ? "Save" : "Edit"}
          </button>
          {editableSections.personalInfo ? (
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium">Preferred Name</label>
                <input
                  type="text"
                  name="preferredName"
                  value={formData.preferredName}
                  onChange={handleInputChange}
                  className="border p-2 w-full rounded"
                />
              </div>
              <div>
                <label className="block text-sm font-medium">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="border p-2 w-full rounded"
                />
              </div>
              <div>
                <label className="block text-sm font-medium">Phone</label>
                <input
                  type="text"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="border p-2 w-full rounded"
                />
              </div>
              <div>
                <label className="block text-sm font-medium">Birth Date</label>
                <input
                  type="date"
                  name="birthDate"
                  value={formData.birthDate}
                  onChange={handleInputChange}
                  className="border p-2 w-full rounded"
                />
              </div>
            </div>
          ) : (
            <div>
              <p><strong>Preferred Name:</strong> {formData.preferredName}</p>
              <p><strong>Email:</strong> {formData.email}</p>
              <p><strong>Phone:</strong> {formData.phone}</p>
              <p><strong>Birth Date:</strong> {formData.birthDate}</p>
            </div>
          )}
        </div>

        {/* Employment Details Section */}
        <div className="border rounded p-4 relative">
          <h2 className="text-lg font-bold mb-2">Employment Details</h2>
          <button
            onClick={() => toggleEdit("employmentDetails")}
            className="absolute top-4 right-4 text-blue-500 hover:underline"
          >
            {editableSections.employmentDetails ? "Save" : "Edit"}
          </button>
          {editableSections.employmentDetails ? (
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium">Hire Date</label>
                <input
                  type="date"
                  name="hireDate"
                  value={formData.hireDate}
                  onChange={handleInputChange}
                  className="border p-2 w-full rounded"
                />
              </div>
              <div>
                <label className="block text-sm font-medium">Manager</label>
                <input
                  type="text"
                  name="manager"
                  value={formData.manager}
                  onChange={handleInputChange}
                  className="border p-2 w-full rounded"
                />
              </div>
              <div>
                <label className="block text-sm font-medium">Department</label>
                <input
                  type="text"
                  name="department"
                  value={formData.department}
                  onChange={handleInputChange}
                  className="border p-2 w-full rounded"
                />
              </div>
              <div>
                <label className="block text-sm font-medium">Job Title</label>
                <input
                  type="text"
                  name="jobTitle"
                  value={formData.jobTitle}
                  onChange={handleInputChange}
                  className="border p-2 w-full rounded"
                />
              </div>
            </div>
          ) : (
            <div>
              <p><strong>Hire Date:</strong> {formData.hireDate}</p>
              <p><strong>Manager:</strong> {formData.manager}</p>
              <p><strong>Department:</strong> {formData.department}</p>
              <p><strong>Job Title:</strong> {formData.jobTitle}</p>
            </div>
          )}
        </div>

        {/* Emergency Contact Section */}
        <div className="border rounded p-4 relative">
          <h2 className="text-lg font-bold mb-2">Emergency Contact</h2>
          <button
            onClick={() => toggleEdit("emergencyContact")}
            className="absolute top-4 right-4 text-blue-500 hover:underline"
          >
            {editableSections.emergencyContact ? "Save" : "Edit"}
          </button>
          {editableSections.emergencyContact ? (
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium">Emergency Contact</label>
                <input
                  type="text"
                  name="emergencyContact"
                  value={formData.emergencyContact}
                  onChange={handleInputChange}
                  className="border p-2 w-full rounded"
                />
              </div>
              <div>
                <label className="block text-sm font-medium">Phone</label>
                <input
                  type="text"
                  name="emergencyPhone"
                  value={formData.emergencyPhone}
                  onChange={handleInputChange}
                  className="border p-2 w-full rounded"
                />
              </div>
            </div>
          ) : (
            <div>
              <p><strong>Emergency Contact:</strong> {formData.emergencyContact}</p>
              <p><strong>Phone:</strong> {formData.emergencyPhone}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default EmployeeProfile;
