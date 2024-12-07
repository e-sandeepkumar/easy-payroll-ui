import React from "react";
import { AiOutlinePrinter, AiOutlineSave, AiOutlineSetting } from "react-icons/ai";

const ActionIcons = ({ onPrint, onSave, onSettings }) => {
  return (
    <div className="flex justify-end gap-4 text-xl text-gray-600">
      <button onClick={onPrint}>
        <AiOutlinePrinter title="Print" />
      </button>
      <button onClick={onSave}>
        <AiOutlineSave title="Save" />
      </button>
      <button onClick={onSettings}>
        <AiOutlineSetting title="Settings" />
      </button>
    </div>
  );
};

export default ActionIcons;
