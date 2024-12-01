import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Chart from "react-apexcharts";
import Home from "./Home";
import Planner from "./Planner";
import useQueryParams from "../Fragments/useQueryParams";

const Dashboard = () => {
  const navigate = useNavigate();
  const { activeTab, pageTitle } = useQueryParams();

    const handleTabClick = (tab) => {
      // Update activeTab state and navigate with query parameter
      navigate(`?tab=${tab}`, { state: { title: pageTitle } });
    };

  return (
    <div className="flex flex-col h-screen">
      {/* Horizontal Navigation */}
      <div className="flex-shrink-0 border-b border-gray-300 p-4 bg-white">
        <div className="flex space-x-4">
          <button
            className={`px-4 py-2 text-sm font-medium ${
              activeTab === "home" ? "text-blue-600 border-b-2 border-blue-600" : "text-gray-600"
            }`}
            onClick={() => handleTabClick("home")}
          >
            Home
          </button>
          <button
            className={`px-4 py-2 text-sm font-medium ${
              activeTab === "planner" ? "text-blue-600 border-b-2 border-blue-600" : "text-gray-600"
            }`}
            onClick={() => handleTabClick("planner")}
          >
            Planner
          </button>
        </div>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto p-4 bg-gray-100">
        {activeTab === "home" && (
          <Home />
        )}

        {activeTab === "planner" && (
          <Planner />
        )}
      </div>
    </div>
  );
};

export default Dashboard;
