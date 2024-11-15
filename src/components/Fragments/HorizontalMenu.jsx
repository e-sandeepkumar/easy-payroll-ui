import React, { useState } from "react";
import { HiOutlineMinus, HiOutlinePlus } from "react-icons/hi";
import Chart from "react-apexcharts";
import menuData from "./menuData"; // Import the menuData

// Chart data for specific items
const columnChartData = {
  options: { chart: { id: "basic-column" }, xaxis: { categories: ["Jan", "Feb", "Mar", "Apr", "May"] } },
  series: [{ name: "Sales", data: [30, 40, 35, 50, 49] }],
};

const groupedBarChartData = {
  options: { chart: { id: "grouped-bar" }, xaxis: { categories: ["Jan", "Feb", "Mar", "Apr", "May"] } },
  series: [
    { name: "Product A", data: [10, 20, 30, 40, 50] },
    { name: "Product B", data: [15, 25, 35, 45, 55] },
  ],
};

const donutChartData = {
  options: { chart: { id: "donut" } },
  series: [44, 55, 13, 43],
};

function HorizontalMenu({ selectedCategory }) {
  const [selectedItem, setSelectedItem] = useState("Overview");
  const [expandedItem, setExpandedItem] = useState(null);

  // Get the menu items for the selected category
  const categoryItems = menuData[selectedCategory] || [];

  // Handle click event for expanding the popup
  const handleExpand = (item) => {
    setExpandedItem(item);
  };

  return (
    <div className="container mx-auto p-4">
      {/* Horizontal Menu */}
      <nav className="bg-gray-200 p-2 rounded-md">
        <ul className="flex space-x-4">
          {categoryItems.map((item) => (
            <li
              key={item}
              onClick={() => setSelectedItem(item)}
              className={`cursor-pointer px-3 py-1 rounded ${
                selectedItem === item
                  ? "bg-blue-500 text-white"
                  : "text-black hover:text-blue-500"
              }`}
            >
              {item}
            </li>
          ))}
        </ul>
      </nav>

      {/* Sections with 2 columns per row */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
        {(selectedItem === "Overview" ? categoryItems : [selectedItem]).map(
          (item) => (
            <div
              key={item}
              className="p-4 bg-gray-100 rounded-lg border border-gray-300 relative overflow-y-auto"
              style={{ height: "40vh" }}
            >
              <h4 className="text-xl font-bold">{item}</h4>

              {/* Render Charts Dynamically */}
              {item === "All Sales" && (
                <Chart
                  options={columnChartData.options}
                  series={columnChartData.series}
                  type="bar"
                  height={200}
                />
              )}
              {item === "Invoices" && (
                <Chart
                  options={groupedBarChartData.options}
                  series={groupedBarChartData.series}
                  type="bar"
                  height={200}
                />
              )}
              {item === "Estimates" && (
                <Chart
                  options={donutChartData.options}
                  series={donutChartData.series}
                  type="donut"
                  height={200}
                />
              )}

              <div className="absolute top-2 right-2">
                {/* Only HiOutlinePlus button in all divs */}
                <button
                  onClick={() => handleExpand(item)}
                  className="text-lg bg-blue-500 hover:bg-blue-600 text-white px-2 py-1 rounded-full transition-all duration-300"
                >
                  <HiOutlinePlus />
                </button>
              </div>
            </div>
          )
        )}
      </div>

      {/* Popup Modal */}
      {expandedItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white p-6 rounded shadow-lg w-[80%] h-[80%] relative overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold">{expandedItem}</h3>
              {/* Only HiOutlineMinus button in the popup */}
              <button
                onClick={() => setExpandedItem(null)}
                className="text-lg"
              >
                <HiOutlineMinus />
              </button>
            </div>
            <div className="p-4">
              {/* Render Chart in Popup */}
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
              <p>Additional details for {expandedItem} can go here.</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default HorizontalMenu;
