import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Chart from "react-apexcharts";
import Home from "./Home";
import Planner from "./Planner";

const Dashboard = () => {
    const location = useLocation();
  const [activeTab, setActiveTab] = useState("Home");
   const [pageTitle, setPageTitle] = useState("");

  useEffect(() => {
      // Parse the title from location.state and set it
      if (location.state?.title) {
        setPageTitle(location.state.title);
      }

      // Parse the 'tab' query parameter from the URL
      const queryParams = new URLSearchParams(location.search);
      const tab = queryParams.get("tab");
      if (tab) {
        setActiveTab(tab);
      }
    }, [location]);

    const handleTabClick = (tab) => {
      setActiveTab(tab);
      navigate(`/?tab=${tab}`, { state: { title: pageTitle } });
    };


  return (
    <div className="flex flex-col h-screen">
      {/* Horizontal Navigation */}
      <div className="flex-shrink-0 border-b border-gray-300 p-4 bg-white">
        <div className="flex space-x-4">
          <button
            className={`px-4 py-2 text-sm font-medium ${
              activeTab === "Home" ? "text-blue-600 border-b-2 border-blue-600" : "text-gray-600"
            }`}
            onClick={() => setActiveTab("Home")}
          >
            Home
          </button>
          <button
            className={`px-4 py-2 text-sm font-medium ${
              activeTab === "Planner" ? "text-blue-600 border-b-2 border-blue-600" : "text-gray-600"
            }`}
            onClick={() => setActiveTab("Planner")}
          >
            Planner
          </button>
        </div>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto p-4 bg-gray-100">
        {activeTab === "Home" && (
          <Home />
        )}

        {activeTab === "Planner" && (
          <Planner />
        )}
      </div>
    </div>
  );
};

export default Dashboard;
