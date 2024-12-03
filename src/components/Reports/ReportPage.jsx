import React, { useState } from 'react';
import Favorites from './Favorites';
import BusinessOverview from "./BusinessOverview";
import WhoOwesYou from "./WhoOwesYou";

const ReportPage = () => {
  const [activeTab, setActiveTab] = useState(0);

  const tabs = ['Standard', 'Custom reports', 'Management reports'];
  const reportCategories = [
    { title: 'Favorites', isFavorite: true },
    { title: 'Business overview', isBusinessOverview: true },
    { title: 'Who owes you', isWhoOwesYou: true },
    { title: 'Sales and customers', content: 'Content for Sales and customers' },
    { title: 'What you owe', content: 'Content for What you owe' },
    { title: 'Expenses and vendors', content: 'Content for Expenses and vendors' },
    { title: 'Sales tax', content: 'Content for Sales tax' },
    { title: 'Employees', content: 'Content for Employees' },
    { title: 'For my accountant', content: 'Content for For my accountant' },
    { title: 'Payroll', content: 'Content for Payroll' },
  ];

  const Accordion = ({ title, children, isFavorite, isBusinessOverview, isWhoOwesYou}) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
      <div className="border rounded mb-2">
        <button
          className="w-full flex justify-between items-center px-4 py-2 text-left text-sm font-medium text-gray-700 hover:bg-gray-100"
          onClick={() => setIsOpen(!isOpen)}
        >
          {title}
          <span>{isOpen ? '-' : '+'}</span>
        </button>
        {isOpen && <div className="px-4 py-2">{isFavorite ? <Favorites /> : children}</div>}
        {isOpen && <div className="px-4 py-2">{isBusinessOverview ? <BusinessOverview /> : children}</div>}
        {isOpen && <div className="px-4 py-2">{isWhoOwesYou ? <WhoOwesYou /> : children}</div>}

      </div>
    );
  };

  return (
    <div className="max-w-4xl mx-auto py-6 px-4">
      <h1 className="text-2xl font-semibold mb-4">Reports</h1>

      {/* Tabs */}
      <div className="flex border-b">
        {tabs.map((tab, index) => (
          <button
            key={index}
            className={`px-4 py-2 text-sm font-medium ${
              activeTab === index ? 'border-b-2 border-green-600 text-green-600' : 'text-gray-600'
            }`}
            onClick={() => setActiveTab(index)}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Accordion */}
      <div className="mt-4">
        {reportCategories.map((category, index) => (
          <Accordion
            key={index}
            title={category.title}
            isFavorite={category.isFavorite}
            isBusinessOverview={category.isBusinessOverview}
            isWhoOwesYou={category.isBusinessOverview}
          >
            {category.content}
          </Accordion>
        ))}
      </div>
    </div>
  );
};


export default ReportPage;
