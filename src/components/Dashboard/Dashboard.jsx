import React, { useState } from "react";
import BankAccount from "./BankAccount";
import ProfitLoss from "./ProfitLoss";
import Expences from "./Expences";

const Dashboard = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState("Select an option");

  const toggleDropdown = () => setIsOpen(!isOpen);

  const handleOptionClick = (option) => {
    setSelected(option);
    setIsOpen(false);
  };

  const options = ["Option 1", "Option 2", "Option 3"];
  return (
    <div class="flex lg:flex-row flex-col">
      <div class="flex-auto">
        <BankAccount />
      </div>
      <div class="  flex-auto">
        <ProfitLoss />
      </div>
      <div class="  flex-auto">
        <Expences />
      </div>
    </div>
  );
};

export default Dashboard;
