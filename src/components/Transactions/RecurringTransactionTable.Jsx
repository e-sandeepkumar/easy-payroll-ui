import React, { useState } from "react";
import Pagination from "./Pagination";

const data = [
  {
    id: 1,
    templateName: "Monthly Building Lease",
    type: "Scheduled",
    txnType: "Bill",
    interval: "Every Month",
    previousDate: "11/11/2024",
    nextDate: "12/11/2024",
    customerVendor: "Hall Properties",
    amount: 900.0,
  },
  {
    id: 2,
    templateName: "Telephone Bill",
    type: "Scheduled",
    txnType: "Bill",
    interval: "Every Month",
    previousDate: "11/11/2024",
    nextDate: "12/11/2024",
    customerVendor: "Cal Telephone",
    amount: 74.36,
  },
  // Add more records as needed
];

const RecurringTransactionTable = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage] = useState(5);

  const totalPages = Math.ceil(data.length / rowsPerPage);

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const currentRows = data.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage
  );

  return (
    <div className="bg-white shadow-md rounded-lg p-4">
      <table className="w-full border-collapse">
        <thead>
          <tr>
            <th className="border p-2">Template Name</th>
            <th className="border p-2">Type</th>
            <th className="border p-2">Txn Type</th>
            <th className="border p-2">Interval</th>
            <th className="border p-2">Previous Date</th>
            <th className="border p-2">Next Date</th>
            <th className="border p-2">Customer/Vendor</th>
            <th className="border p-2">Amount</th>
          </tr>
        </thead>
        <tbody>
          {currentRows.map((row) => (
            <tr key={row.id}>
              <td className="border p-2">{row.templateName}</td>
              <td className="border p-2">{row.type}</td>
              <td className="border p-2">{row.txnType}</td>
              <td className="border p-2">{row.interval}</td>
              <td className="border p-2">{row.previousDate}</td>
              <td className="border p-2">{row.nextDate}</td>
              <td className="border p-2">{row.customerVendor}</td>
              <td className="border p-2">{row.amount}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={handlePageChange}
      />
    </div>
  );
};

export default RecurringTransactionTable;
o