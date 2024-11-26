import React, { useState } from "react";
import { FaUser, FaBox, FaFileInvoice, FaSync, FaMoneyBill, FaReceipt, FaUniversity, FaCreditCard, FaFileAlt } from "react-icons/fa";
import Chart from "react-apexcharts";

const SalesOverview = () => {
  // State for progress bar
  const [progress, setProgress] = useState({
    percentage: 0,
    text: "Click on a step to see progress.",
  });

  // Steps for the service overview
  const steps = [
    {
      id: 1,
      title: "Get paid anywhere",
      description: "Download the QuickBooks GoPayment app so you're always ready to get paid with credit or debit cards.",
      buttons: ["Not now", "Download the app"],
      percentage: 50,
    },
    {
      id: 2,
      title: "Send an invoice that your customer can pay online",
      description: "Get instant updates when they view and pay the invoice.",
      buttons: ["Not now", "Create an invoice"],
      percentage: 100,
    },
  ];

  // Quick Actions Data
  const quickActions = [
    { id: 1, label: "Customer", icon: <FaUser className="text-green-500 text-3xl" /> },
    { id: 2, label: "Product or Service", icon: <FaBox className="text-green-500 text-3xl" /> },
    { id: 3, label: "Estimate", icon: <FaFileInvoice className="text-green-500 text-3xl" /> },
    { id: 4, label: "Invoice", icon: <FaFileInvoice className="text-green-500 text-3xl" /> },
    { id: 5, label: "Recurring Invoice", icon: <FaSync className="text-green-500 text-3xl" /> },
    { id: 6, label: "Receive Payment", icon: <FaMoneyBill className="text-green-500 text-3xl" /> },
    { id: 7, label: "Sales Receipt", icon: <FaReceipt className="text-green-500 text-3xl" /> },
    { id: 8, label: "Bank Deposit", icon: <FaUniversity className="text-green-500 text-3xl" /> },
    { id: 9, label: "Take Payment", icon: <FaCreditCard className="text-green-500 text-3xl" /> },
    { id: 10, label: "Create Statement", icon: <FaFileAlt className="text-green-500 text-3xl" /> },
  ];

  // Overdue Invoices Data
  const overdueInvoices = [
    { id: 1, name: "Sushi by Katsuyuki", amount: "$80.00", due: "11/19/2024" },
    { id: 2, name: "Freeman Sporting Goods", amount: "$54.00", due: "11/19/2024" },
    { id: 3, name: "Shara Barnett Design", amount: "$274.50", due: "11/14/2024" },
    { id: 4, name: "Jeff's Jalopies", amount: "$81.00", due: "11/06/2024" },
    { id: 5, name: "Amy's Bird Sanctuary", amount: "$459.00", due: "11/06/2024" },
    { id: 6, name: "John Melton", amount: "$750.00", due: "11/01/2024" },
    { id: 7, name: "Design Co.", amount: "$129.00", due: "10/30/2024" },
    { id: 8, name: "Tech Solutions", amount: "$200.00", due: "10/28/2024" },
  ];

  // Timeseries Chart Options (Income Over Time)
    const timeseriesOptions = {
      chart: {
        type: "area",
        zoom: { enabled: true },
      },
      dataLabels: { enabled: false },
      stroke: { curve: "smooth" },
      xaxis: {
        type: "datetime",
        categories: [
          "2023-11-01",
          "2023-11-02",
          "2023-11-03",
          "2023-11-04",
          "2023-11-05",
          "2023-11-06",
          "2023-11-07",
        ],
      },
      yaxis: {
        title: { text: "Income ($)" },
      },
      tooltip: {
        x: { format: "dd MMM yyyy" },
      },
    };

    const timeseriesData = [
      {
        name: "Income",
        data: [1200, 1400, 1000, 1700, 1500, 1800, 2000],
      },
    ];

    // Donut Chart Options (Unpaid Section)
    const donutOptions = {
      chart: {
        type: "donut",
      },
      labels: ["Overdue", "Not Due"],
      colors: ["#FF4560", "#008FFB"],
    };

    const donutData = [1525.5, 3756.02];

  return (
    <div className="flex">
      {/* Left Section */}
      <div className="w-2/3 space-y-6">
        {/* Steps */}
        {steps.map((step) => (
          <div
            key={step.id}
            className="relative p-4 bg-white shadow rounded hover:bg-gray-100 transition duration-300 cursor-pointer"
            onClick={() =>
              setProgress({ percentage: step.percentage, text: step.title })
            }
          >
            <div className="flex items-center mb-2">
              <div className="w-6 h-6 flex items-center justify-center rounded-full bg-green-500 text-white">
                {step.id}
              </div>
              <h3 className="ml-3 font-semibold text-lg">{step.title}</h3>
            </div>
            <p className="text-gray-600 mb-4">{step.description}</p>
            <div className="absolute bottom-4 left-4 right-4 opacity-0 hover:opacity-100 transition-opacity duration-300 flex justify-between">
              {step.buttons.map((btn, idx) => (
                <button
                  key={idx}
                  className={`px-4 py-2 ${
                    idx === 1
                      ? "bg-green-500 text-white"
                      : "text-blue-600 hover:underline"
                  } rounded`}
                >
                  {btn}
                </button>
              ))}
            </div>
          </div>
        ))}

        {/* Quick Actions */}
        <div className="bg-white p-6 shadow rounded">
          <h3 className="font-semibold text-lg mb-4">Quick Actions</h3>
          <div className="grid grid-cols-5 gap-4">
            {quickActions.map((action) => (
              <div
                key={action.id}
                className="flex flex-col items-center justify-center p-4 bg-gray-100 rounded shadow hover:bg-gray-200 transition duration-300 cursor-pointer"
              >
                {action.icon}
                <p className="text-center text-gray-700 mt-2">{action.label}</p>
              </div>
            ))}
          </div>
        </div>
        {/* Income Over Time */}
        <div className="bg-white p-6 shadow rounded">
          <h3 className="font-semibold text-lg mb-4">Income Over Time</h3>
          <Chart
            options={timeseriesOptions}
            series={timeseriesData}
            type="area"
            height="300"
          />
        </div>

        {/* Unpaid Section */}
          <div className="bg-white p-6 shadow rounded">
            <h3 className="font-semibold text-lg mb-4">Unpaid</h3>
            <div className="grid grid-cols-2">
              {/* Donut Chart */}
              <div>
                <Chart
                  options={donutOptions}
                  series={donutData}
                  type="donut"
                  height="200"
                />
              </div>
              {/* Unpaid Summary */}
              <div className="flex flex-col justify-center">
                <p className="text-xl font-bold">$5,281.52</p>
                <p className="text-sm text-gray-600 mb-4">20 payment requests</p>
                <p className="text-sm text-gray-600">
                  <strong>Overdue:</strong> $1,525.50
                </p>
                <p className="text-sm text-gray-600">
                  <strong>Not due:</strong> $3,756.02
                </p>
                <p className="text-blue-500 mt-2 cursor-pointer hover:underline">
                  View unpaid invoices
                </p>
              </div>
            </div>
          </div>
           {/* Discover More Section */}
            <div className="grid grid-cols-3 gap-6">
              <div className="col-span-2 bg-white p-6 shadow rounded">
                <h3 className="font-semibold text-lg mb-4">Discover More</h3>
                <p className="text-gray-600">
                  Create and send a link your customers can use to pay you. It's quick, easy, and secure!
                </p>
                <button className="text-green-500 hover:underline mt-2">Let’s go</button>
              </div>
            </div>

      </div>

      {/* Right Section */}
      <div className="w-1/3 ml-6 space-y-6">
        {/* Progress Bar */}
        <div className="p-4 bg-white shadow rounded">
          <h3 className="font-semibold text-lg mb-2">Setup Progress</h3>
          <p className="text-gray-600 mb-4">{progress.text}</p>
          <div className="relative w-full h-4 bg-gray-200 rounded">
            <div
              style={{ width: `${progress.percentage}%` }}
              className="absolute h-full bg-green-500 rounded transition-all duration-300"
            ></div>
          </div>
          <p className="mt-2 text-gray-600 text-sm">{progress.percentage}% Done</p>
        </div>

        {/* Overdue Invoices */}
        <div className="p-4 bg-white shadow rounded">
          <h3 className="font-semibold text-lg mb-4">Overdue Invoices</h3>
          <p className="text-xl font-bold mb-2">$1,525.50</p>
          <p className="text-sm text-gray-600 mb-4">10 overdue</p>

          {/* Scrollable Rows */}
          <div className="max-h-40 overflow-y-scroll">
            <ul className="space-y-4">
              {overdueInvoices.map((invoice) => (
                <li key={invoice.id} className="flex justify-between">
                  <div>
                    <p className="font-semibold">{invoice.name}</p>
                    <p className="text-gray-500 text-sm">Due {invoice.due}</p>
                  </div>
                  <p className="font-bold">{invoice.amount}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

    </div>

  );
};

export default SalesOverview;
