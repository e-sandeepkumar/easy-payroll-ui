import React, { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { FaChevronDown, FaChevronUp, FaUser, FaMapMarkerAlt, FaStickyNote, FaCreditCard, FaInfoCircle } from "react-icons/fa";

const CollapsibleBlock = ({ title, icon, children, blockRef }) => {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="border-b" ref={blockRef}>
      {/* Block Header */}
      <div
        className="flex justify-between items-center p-4 cursor-pointer"
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="flex items-center gap-2">
          {icon}
          <h2 className="text-lg font-bold">{title}</h2>
        </div>
        {isOpen ? (
          <FaChevronUp className="text-gray-500" />
        ) : (
          <FaChevronDown className="text-gray-500" />
        )}
      </div>
      {/* Block Content */}
      {isOpen && <div className="p-4">{children}</div>}
    </div>
  );
};

const NewCustomer = () => {
  const navigate = useNavigate();

  // Refs for each block
  const nameAndContactRef = useRef(null);
  const addressesRef = useRef(null);
  const notesRef = useRef(null);
  const paymentsRef = useRef(null);
  const additionalInfoRef = useRef(null);

  // Scroll to specific block
  const scrollToBlock = (blockRef) => {
    blockRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="fixed inset-0 bg-gray-900 bg-opacity-50 flex justify-end">
      {/* Right-side Popup */}
      <div className="bg-white w-full md:w-1/3 h-full shadow-lg flex flex-col">
        {/* Popup Header */}
        <div className="flex justify-between items-center p-4 border-b">
          <div className="flex items-center gap-2">
            {/* Toolbar with icons */}
            <FaUser
              className="text-gray-500 cursor-pointer"
              title="Name and Contact"
              onClick={() => scrollToBlock(nameAndContactRef)}
            />
            <FaMapMarkerAlt
              className="text-gray-500 cursor-pointer"
              title="Addresses"
              onClick={() => scrollToBlock(addressesRef)}
            />
            <FaStickyNote
              className="text-gray-500 cursor-pointer"
              title="Notes and Attachments"
              onClick={() => scrollToBlock(notesRef)}
            />
            <FaCreditCard
              className="text-gray-500 cursor-pointer"
              title="Payments"
              onClick={() => scrollToBlock(paymentsRef)}
            />
            <FaInfoCircle
              className="text-gray-500 cursor-pointer"
              title="Additional Info"
              onClick={() => scrollToBlock(additionalInfoRef)}
            />
          </div>
          <button
            className="text-gray-500 hover:text-gray-800"
            onClick={() => navigate("/cutomLeads?tab=custOverview")}
          >
            X
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto">
          <CollapsibleBlock
            title="Name and Contact"
            icon={<FaUser className="text-gray-500" />}
            blockRef={nameAndContactRef}
          >
            <div className="grid grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="First Name"
                className="border rounded p-2"
              />
              <input
                type="text"
                placeholder="Last Name"
                className="border rounded p-2"
              />
              <input
                type="text"
                placeholder="Email"
                className="border rounded p-2 col-span-2"
              />
              <input
                type="text"
                placeholder="Phone Number"
                className="border rounded p-2 col-span-2"
              />
            </div>
          </CollapsibleBlock>

          <CollapsibleBlock
            title="Addresses"
            icon={<FaMapMarkerAlt className="text-gray-500" />}
            blockRef={addressesRef}
          >
            <div className="grid grid-cols-1 gap-4">
              <input
                type="text"
                placeholder="Billing Address"
                className="border rounded p-2"
              />
              <input
                type="text"
                placeholder="Shipping Address"
                className="border rounded p-2"
              />
            </div>
          </CollapsibleBlock>

          <CollapsibleBlock
            title="Notes and Attachments"
            icon={<FaStickyNote className="text-gray-500" />}
            blockRef={notesRef}
          >
            <textarea
              placeholder="Add notes here"
              className="border rounded p-2 w-full"
              rows="4"
            />
            <button className="mt-2 bg-blue-500 text-white py-2 px-4 rounded">
              Attach File
            </button>
          </CollapsibleBlock>

          <CollapsibleBlock
            title="Payments"
            icon={<FaCreditCard className="text-gray-500" />}
            blockRef={paymentsRef}
          >
            <div className="grid grid-cols-1 gap-4">
              <input
                type="text"
                placeholder="Credit Card Info"
                className="border rounded p-2"
              />
              <input
                type="text"
                placeholder="Bank Account Details"
                className="border rounded p-2"
              />
            </div>
          </CollapsibleBlock>

          <CollapsibleBlock
            title="Additional Info"
            icon={<FaInfoCircle className="text-gray-500" />}
            blockRef={additionalInfoRef}
          >
            <textarea
              placeholder="Add additional information"
              className="border rounded p-2 w-full"
              rows="4"
            />
          </CollapsibleBlock>
        </div>

        {/* Static Save Button */}
        <div className="p-4 border-t">
          <button className="bg-green-500 text-white w-full py-2 rounded">
            Save
          </button>
        </div>
      </div>
    </div>
  );
};

export default NewCustomer;
