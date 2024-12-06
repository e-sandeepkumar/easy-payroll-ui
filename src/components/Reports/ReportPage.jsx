import React, { useState } from 'react';
import Favorites from './Favorites';
import BusinessOverview from './BusinessOverview';
import WhoOwesYou from './WhoOwesYou';
import SalesAndCustomers from './SalesAndCustomers';
import WhatYouOwe from './WhatYouOwe';
import ExpensesAndVendors from './ExpensesAndVendors';
import SalesTax from './SalesTax';
import Employees from './Employees';
import ForMyAccountant from './ForMyAccountant';
import Payroll from './Payroll';
import ManagementReports from "./ManagementReports";
import CustomReport from "./CustomReport";

const ReportPage = () => {
  const [activeTab, setActiveTab] = useState(0);

  // Shared state for Favorites
  const [favorites, setFavorites] = useState([]);

  // State for managing open accordions
  const [openAccordions, setOpenAccordions] = useState({});

  // Dynamic state for report categories
  const [reportCategories, setReportCategories] = useState([
    {
      title: 'Business overview',
      component: BusinessOverview,
      items: [
        'Audit Log',
        'Balance Sheet',
        'Balance Sheet Comparison',
        'Balance Sheet Detail',
        'Balance Sheet Summary',
        'Statement of Cash Flows',
        'Business Snapshot',
        'Profit and Loss',
      ],
    },
    {
      title: 'Who owes you',
      component: WhoOwesYou,
      items: ['Invoices', 'Outstanding Payments', 'Aging Summary'],
    },
    {
      title: 'Sales and customers',
      component: SalesAndCustomers,
      items: ['Sales Report', 'Customer Details', 'Order Summary'],
    },
    {
      title: 'What you owe',
      component: WhatYouOwe,
      items: ['Vendor Payments', 'Unpaid Bills'],
    },
    {
      title: 'Expenses and vendors',
      component: ExpensesAndVendors,
      items: ['Expense Summary', 'Vendor Details'],
    },
    {
      title: 'Sales tax',
      component: SalesTax,
      items: ['Tax Summary', 'Tax Details'],
    },
    {
      title: 'Employees',
      component: Employees,
      items: ['Employee Details', 'Payroll Summary'],
    },
    {
      title: 'For my accountant',
      component: ForMyAccountant,
      items: ['Accountant Notes', 'Year-End Summary'],
    },
    {
      title: 'Payroll',
      component: Payroll,
      items: ['Payroll Details', 'Payroll Reports'],
    },
  ]);

  const handleToggleFavorite = (item, section) => {
    setFavorites((prevFavorites) => {
      const isAlreadyFavorite = prevFavorites.find((fav) => fav.item === item);

      if (isAlreadyFavorite) {
        // If the item is already in Favorites, remove it and put it back in the original section
        setReportCategories((prevCategories) =>
          prevCategories.map((cat) =>
            cat.title === section
              ? { ...cat, items: [...cat.items, item] }
              : cat
          )
        );
        return prevFavorites.filter((fav) => fav.item !== item);
      } else {
        // If not in Favorites, add it and remove it from the original section
        setReportCategories((prevCategories) =>
          prevCategories.map((cat) =>
            cat.title === section
              ? { ...cat, items: cat.items.filter((i) => i !== item) }
              : cat
          )
        );
        return [...prevFavorites, { item, section }];
      }
    });
  };

  const toggleAccordion = (title) => {
    setOpenAccordions((prevOpenAccordions) => ({
      ...prevOpenAccordions,
      [title]: !prevOpenAccordions[title],
    }));
  };

  const Accordion = ({ title, component: Component, items }) => {
    const isOpen = openAccordions[title] || false;

    return (
      <div className="border rounded mb-2">
        {/* Accordion Header */}
        <div
          className="w-full flex justify-between items-center px-4 py-2 text-left text-sm font-medium text-gray-700 hover:bg-gray-100 cursor-pointer"
          onClick={() => toggleAccordion(title)}
        >
          {title}
          <span>{isOpen ? '-' : '+'}</span>
        </div>

        {/* Accordion Content */}
        {isOpen && (
          <div className="px-4 py-2">
            <Component
              items={items}
              favorites={favorites}
              onToggleFavorite={handleToggleFavorite}
            />
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="max-w-4xl mx-auto py-6 px-4">
      <h1 className="text-2xl font-semibold mb-4">Reports</h1>

      {/* Tabs */}
      <div className="flex border-b">
        {['Standard', 'Custom reports', 'Management reports'].map((tab, index) => (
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

      {/* Conditional Rendering for Standard Tab */}
      {activeTab === 0 && (
        <div className="mt-4">
          {/* Favorites Section */}
          <div className="border rounded mb-2">
            <div className="w-full flex justify-between items-center px-4 py-2 text-left text-sm font-medium text-gray-700">
              Favorites
              <span>-</span>
            </div>
            <div className="px-4 py-2">
              <Favorites
                favorites={favorites}
                onToggleFavorite={handleToggleFavorite}
              />
            </div>
          </div>

          {/* Other Sections */}
          {reportCategories.map((category, index) => (
            <Accordion
              key={index}
              title={category.title}
              component={category.component}
              items={category.items}
            />
          ))}
        </div>
      )}
      {activeTab === 2 && <ManagementReports />}
      {activeTab === 1 && <CustomReport />}
    </div>
  );
};

export default ReportPage;
