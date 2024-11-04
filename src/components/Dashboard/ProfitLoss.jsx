import React, { useState } from "react";
import Dropdown from "../common/dropdown";

const ProfitLoss = () => {
    const handleSelect = (selectedOption) => {
        console.log('Selected:', selectedOption);
      };
  const options = ['Last Month', 'Current Month'];
  return (
        <div className="border border-gray-300 bg-white p-6 mr-4 rounded-lg shadow-lg">
          <div class="flex flex-row justify-between ">
            <h2 className="text-lg uppercase mb-4">PROFIT & LOSS</h2>
            <p>
            <Dropdown options={options} onSelect={handleSelect} />
            </p>
          </div>
        </div>
  );
};

export default ProfitLoss;
