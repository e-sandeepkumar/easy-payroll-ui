import React, { useState } from "react";

const BankAccount = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState('Select an option');

  const toggleDropdown = () => setIsOpen(!isOpen);
  
  const handleOptionClick = (option) => {
    setSelected(option);
    setIsOpen(false);
  };

  const options = ['Option 1', 'Option 2', 'Option 3'];
  return (
        <div className="border border-gray-300 bg-white p-6 mr-4 rounded-lg shadow-lg">
          <div class="flex flex-row justify-between ">
            <h2 className="text-lg uppercase mb-4">Bank Accounts</h2>
            <p>As of today</p>
          </div>
        </div>
  );
};

export default BankAccount;
