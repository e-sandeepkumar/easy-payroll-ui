import React, { useState } from "react";
import BudgetModal from "./BudgetModal";

const BudgetOverview = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const openModal = () => setIsModalOpen(true);
    const closeModal = () => setIsModalOpen(false);

  return (
    <div className="bg-gray-50 min-h-screen flex items-center justify-center p-6">
      <div className="bg-white shadow-md rounded-lg p-8 max-w-3xl">
        <h1 className="text-2xl font-bold text-gray-800 mb-4">
          Plan better with budgets
        </h1>
        <p className="text-gray-600 mb-4">
          Manage all your profit and loss and balance sheet budgets in one
          place.
        </p>
        <a
          href="#"
          className="text-blue-600 hover:underline flex items-center mb-6"
        >
          See how it works
          <span className="ml-2 text-sm text-gray-400">(4:12)</span>
        </a>
        <ul className="list-disc list-inside text-gray-700 mb-6 space-y-2">
          <li>Use the latest data available in QuickBooks to make budgets.</li>
          <li>
            See if you’re on track by comparing actual performance with
            budgeted numbers.
          </li>
          <li>
            Bring in profit and loss budgets created elsewhere into
            QuickBooks.
          </li>
        </ul>
        <div className="flex space-x-4">
          <button className="bg-green-500 text-white px-6 py-2 rounded-lg shadow-md hover:bg-green-600 transition"
            onClick={openModal}
          >
            Create budget
          </button>
          <button className="bg-gray-200 text-gray-800 px-6 py-2 rounded-lg shadow-md hover:bg-gray-300 transition">
            Import budget
          </button>
        </div>
      </div>
      {/* Modal */}
      <BudgetModal isOpen={isModalOpen} onClose={closeModal} />
    </div>
  );
};

export default BudgetOverview;
