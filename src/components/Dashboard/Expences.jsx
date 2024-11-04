import React, { useState } from "react";
import Dropdown from "../Common/dropdown";

const Expences = () => {
    const handleSelect = (selectedOption) => {
        console.log('Selected:', selectedOption);
      };
    
  const options = ['Last 30 Days',"Last 3 Months", "Last 6 Months"];
  return (
        <div className="border border-gray-300 bg-white p-6 mr-4 rounded-lg shadow-lg">
          <div class="flex flex-row justify-between ">
            <h2 className="text-lg uppercase mb-4">Expenses</h2>
            <p>
            <Dropdown options={options} onSelect={handleSelect} />
            </p>
          </div>
        </div>
  );
};

export default Expences;
