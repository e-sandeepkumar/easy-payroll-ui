import React from "react";

const Marketing = () => {
  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="text-center py-6 px-4">
        <p className="text-gray-700 text-lg max-w-3xl mx-auto">
          Mailchimp takes the creative pressure off your plate and pulls in invoice data
          and transaction history from QuickBooks so you can connect in meaningful ways.**
        </p>
      </div>

      {/* Navigation Buttons */}
      <div className="flex justify-center gap-4 py-4 px-4">
        <button className="px-6 py-2 bg-white border border-gray-300 rounded-md shadow-sm text-gray-800 hover:bg-gray-100">
          Get more time back
        </button>
        <button className="px-6 py-2 bg-gray-200 border border-gray-300 rounded-md shadow-sm text-gray-800 hover:bg-gray-300">
          Stay connected, grow your business
        </button>
        <button className="px-6 py-2 bg-gray-200 border border-gray-300 rounded-md shadow-sm text-gray-800 hover:bg-gray-300">
          Guidance to get you started
        </button>
      </div>

      {/* Content Section */}
      <div className="py-12 px-4">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          {/* Left Text */}
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Design faster with AI-powered tools
            </h1>
            <p className="text-gray-600 text-lg leading-relaxed">
              Build ads, emails, and social posts in just a few clicks. Mailchimp’s Creative
              Assistant suggests images, pulls in your logo, fonts, and colors that you can edit
              to fit your brand.**
            </p>
          </div>

          {/* Right Image */}
          <div className="bg-white border border-gray-200 rounded-lg shadow-md overflow-hidden">
            <div className="p-4">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Creative Assistant</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-100 p-4 flex items-center justify-center">
                  <img
                    src="https://via.placeholder.com/150"
                    alt="Potted Planter"
                    className="rounded-md"
                  />
                </div>
                <div className="flex flex-col justify-center text-center">
                  <p className="text-gray-700 text-md font-semibold">Potted Planter</p>
                  <p className="text-gray-500 text-sm">Indoor plants</p>
                </div>
                <div className="bg-gray-100 p-4 flex items-center justify-center">
                  <img
                    src="https://via.placeholder.com/150"
                    alt="Potted Planter"
                    className="rounded-md"
                  />
                </div>
                <div className="flex flex-col justify-center text-center">
                  <p className="text-gray-700 text-md font-semibold">Potted Planter</p>
                  <p className="text-gray-500 text-sm">Indoor plants</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Marketing;
