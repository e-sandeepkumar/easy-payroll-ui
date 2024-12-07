import React from "react";
import { FaMapMarkerAlt, FaMobileAlt } from "react-icons/fa";

const TimeOverviewPage = () => {
  return (
    <div className="bg-gray-100 min-h-screen flex justify-center items-center">
      <div className="max-w-6xl bg-white rounded-lg shadow-lg p-8 flex flex-col md:flex-row gap-8">
        {/* Left Section */}
        <div className="flex-1">
          <h1 className="text-3xl font-bold text-gray-800">
            Supercharge your time
          </h1>
          <p className="text-gray-600 mt-4">
            Get ready to track time, manage projects, and so much more with
            QuickBooks Time.
          </p>
          <div className="mt-6 space-y-4">
            {/* Feature 1 */}
            <div className="flex items-start gap-4">
              <div className="h-10 w-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold">
                ✓
              </div>
              <div>
                <h2 className="text-lg font-semibold text-gray-800">
                  View your team's location
                </h2>
                <p className="text-gray-600">
                  Use the mobile app with GPS to see where workers are, no
                  matter where they roam.
                </p>
              </div>
            </div>
            {/* Feature 2 */}
            <div className="flex items-start gap-4">
              <div className="h-10 w-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold">
                ✓
              </div>
              <div>
                <h2 className="text-lg font-semibold text-gray-800">
                  Manage time for projects
                </h2>
                <p className="text-gray-600">
                  Create tasks within projects, assign them to workers, and
                  track time against them.
                </p>
              </div>
            </div>
            {/* Feature 3 */}
            <div className="flex items-start gap-4">
              <div className="h-10 w-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold">
                ✓
              </div>
              <div>
                <h2 className="text-lg font-semibold text-gray-800">
                  Track time from any device
                </h2>
                <p className="text-gray-600">
                  Trust automated time tracking to keep your timesheets accurate
                  and payroll painless.
                </p>
              </div>
            </div>
          </div>
          {/* Button */}
          <button className="mt-6 bg-green-500 text-white px-6 py-3 rounded-lg shadow hover:bg-green-600">
            Launch QuickBooks Time
          </button>
        </div>

        {/* Right Section */}
        <div className="flex-1 flex items-center justify-center">
          <div className="relative flex flex-col items-center gap-8">
            <div className="flex flex-col items-center">
              <div className="p-6 bg-gray-100 rounded-full shadow-lg">
                <FaMapMarkerAlt className="text-blue-500 text-6xl" />
              </div>
              <p className="mt-4 text-gray-800 font-semibold">
                Interactive Map
              </p>
            </div>
            <div className="flex flex-col items-center">
              <div className="p-6 bg-gray-100 rounded-full shadow-lg">
                <FaMobileAlt className="text-green-500 text-6xl" />
              </div>
              <p className="mt-4 text-gray-800 font-semibold">
                Mobile Friendly
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TimeOverviewPage;
