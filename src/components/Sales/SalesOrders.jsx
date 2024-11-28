import React from "react";

const SalesOrders = () => {
  return (
    <div className="min-h-screen bg-gray-100 p-6">

      {/* Main Section */}
      <div className="mt-8 bg-white shadow-lg rounded-lg p-6 flex">
        <div className="w-2/3">
          <h1 className="text-2xl font-bold text-gray-900">
            Seamlessly connect your sales channels
          </h1>
          <p className="mt-4 text-gray-700">
            We'll automatically bring in your orders and payouts — so you can
            track everything in one place.
          </p>
          <ul className="mt-4 space-y-2">
            <li className="flex items-center space-x-2">
              <span className="text-green-600">✔</span>
              <span className="text-gray-700">Match payouts with bank deposits in a few clicks</span>
            </li>
            <li className="flex items-center space-x-2">
              <span className="text-green-600">✔</span>
              <span className="text-gray-700">Run reports and see trends at a glance</span>
            </li>
            <li className="flex items-center space-x-2">
              <span className="text-green-600">✔</span>
              <span className="text-gray-700">Stay on top of cash flow effortlessly</span>
            </li>
          </ul>
          <button className="mt-6 bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
            Connect sales channel
          </button>
        </div>
        <div className="w-1/3 flex justify-center items-center">
          <img
            src="/sales-channels.png"
            alt="Sales Channels"
            className="w-full h-auto"
          />
        </div>
      </div>

      {/* Tips & Resources */}
      <div className="mt-8">
        <h2 className="text-lg font-bold text-gray-900">Tips & Resources</h2>
        <ul className="mt-4 space-y-2">
          <li>
            <a href="#record-sales" className="text-blue-600 hover:underline">
              Record third-party sales and fees
            </a>
          </li>
          <li>
            <a href="#add-payouts" className="text-blue-600 hover:underline">
              Add payouts to your books
            </a>
          </li>
          <li>
            <a href="#connect-channel" className="text-blue-600 hover:underline">
              Connect a sales channel
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default SalesOrders;
