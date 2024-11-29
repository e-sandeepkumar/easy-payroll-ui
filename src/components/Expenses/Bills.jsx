import React, { useState } from "react";
import ForReview from "./ForReview";
import Unpaid from "./Unpaid";
import Paid from "./Paid";

const Bills = () => {
  const [activeTab, setActiveTab] = useState("For Review");

  return (
    <div className="p-8 bg-gray-100 min-h-screen">
      {/* Horizontal Navigation */}
      <div className="flex justify-between items-center mb-4">
        <div className="flex gap-4">
          {["For Review", "Unpaid", "Paid"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 border-b-2 ${
                activeTab === tab
                  ? "border-green-500 text-green-500 font-bold"
                  : "border-transparent text-gray-500"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
        <div className="flex gap-4 text-sm text-blue-500">
          <button className="underline">Show Bill Pay Payments</button>
          <button className="underline">How to Manage Bills</button>
        </div>
      </div>

      {/* Render Content Based on Active Tab */}
      {activeTab === "For Review" && <ForReview />}
      {activeTab === "Unpaid" && <Unpaid />}
      {activeTab === "Paid" && <Paid />}
    </div>
  );
};


export default Bills;
