import React, { useState } from 'react';
import Chart from 'react-apexcharts'; // Import ApexCharts
import { HiOutlineMinus, HiOutlinePlus } from 'react-icons/hi';

const HorizontalMenu = () => {
  const [selectedItem, setSelectedItem] = useState("Overview");
  const [expandedItem, setExpandedItem] = useState(null);

  const menuItems = [
    "Overview",
    "All Sales",
    "Invoices",
    "Estimates",
    "Sales Orders",
    "Customers",
    "Product & Services"
  ];

  // Chart data for different sections
  const columnChartData = {
    series: [{ name: "Sales", data: [10, 20, 30, 40, 50] }],
    options: {
      chart: { type: "bar" },
      xaxis: { categories: ["Jan", "Feb", "Mar", "Apr", "May"] },
      title: { text: "Basic Column Chart" }
    }
  };

  const groupedBarChartData = {
    series: [
      { name: "2019", data: [30, 40, 45, 50, 49] },
      { name: "2020", data: [40, 60, 55, 70, 80] }
    ],
    options: {
      chart: { type: "bar" },
      xaxis: { categories: ["Q1", "Q2", "Q3", "Q4", "Q5"] },
      title: { text: "Grouped Bar Chart" },
      plotOptions: { bar: { horizontal: false } }
    }
  };

  const donutChartData = {
    series: [44, 55, 41, 17],
    options: {
      chart: { type: "donut" },
      labels: ["A", "B", "C", "D"],
      title: { text: "Simple Donut Chart" }
    }
  };

  return (
    <div className="p-4">
      {/* Menu Section */}
      <div className="flex flex-wrap gap-4 mb-4">
        {menuItems.map((item, idx) => (
          <button
            key={idx}
            onClick={() => {
              setSelectedItem(item);
              setExpandedItem(null);
            }}
            className={`px-4 py-2 border rounded ${
              selectedItem === item ? 'bg-blue-500 text-white' : 'bg-gray-100 hover:bg-gray-200'
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      {/* Content Section */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
        {selectedItem === "Overview" ? (
          menuItems.map((item, idx) => (
            <div key={idx} className="border border-gray-300 bg-white p-6 mr-4 mb-4 rounded-lg shadow-lg relative overflow-hidden h-[300px] w-[80%]">
              <div className="flex justify-between items-center p-2">
                <h3 className="text-lg font-bold">{item}</h3>
                <button onClick={() => setExpandedItem(item)} className="text-sm">
                  <HiOutlinePlus />
                </button>
              </div>
              <div className="overflow-y-auto h-[150px] p-2">
                {item === "All Sales" && <Chart options={columnChartData.options} series={columnChartData.series} type="bar" height={150} />}
                {item === "Invoices" && <Chart options={groupedBarChartData.options} series={groupedBarChartData.series} type="bar" height={150} />}
                {item === "Estimates" && <Chart options={donutChartData.options} series={donutChartData.series} type="donut" height={150} />}
                <p className="break-words max-w-md">Content for {item}</p>
              </div>
            </div>
          ))
        ) : (
          selectedItem && (
            <div className="border border-gray-300 bg-white p-6 mr-4 mb-4 rounded-lg shadow-lg relative overflow-hidden h-[300px] w-[80%]">
              <div className="flex justify-between items-center p-2">
                <h3 className="text-lg font-bold">{selectedItem}</h3>
                <button onClick={() => setExpandedItem(selectedItem)} className="text-lg bg-blue-500 hover:bg-blue-600 text-white px-2 py-1 rounded-full transition-all duration-300">
                  <HiOutlinePlus />
                </button>
              </div>
              <div className="overflow-y-auto h-[150px] p-2">
                {selectedItem === "All Sales" && <Chart options={columnChartData.options} series={columnChartData.series} type="bar" height={150} />}
                {selectedItem === "Invoices" && <Chart options={groupedBarChartData.options} series={groupedBarChartData.series} type="bar" height={150} />}
                {selectedItem === "Estimates" && <Chart options={donutChartData.options} series={donutChartData.series} type="donut" height={150} />}
                <p className="break-words max-w-md">Content for {selectedItem}</p>
              </div>
            </div>
          )
        )}
      </div>

      {/* Popup Modal for Expanded Item */}
      {expandedItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white bg-opacity-90 p-6 rounded shadow-lg w-[80%] h-[80%] relative">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold">{expandedItem}</h3>
              <button onClick={() => setExpandedItem(null)} className="text-lg bg-gray-200 hover:bg-gray-300 text-gray-700 px-2 py-1 rounded-full transition-all duration-300">
                <HiOutlineMinus />
              </button>
            </div>
            <div className="overflow-y-auto h-full p-4">
              {expandedItem === "All Sales" && (
                <Chart
                  options={columnChartData.options}
                  series={columnChartData.series}
                  type="bar"
                  height={300}
                />
              )}
              {expandedItem === "Invoices" && (
                <Chart
                  options={groupedBarChartData.options}
                  series={groupedBarChartData.series}
                  type="bar"
                  height={300}
                />
              )}
              {expandedItem === "Estimates" && (
                <Chart
                  options={donutChartData.options}
                  series={donutChartData.series}
                  type="donut"
                  height={300}
                />
              )}
              <p className="break-words max-w-md">Content for {expandedItem}</p>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default HorizontalMenu;
