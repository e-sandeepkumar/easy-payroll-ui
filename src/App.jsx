import { useState } from "react";
import "./App.css";
import React from "react";
import "./index.css";
import InvoiceForm from "./components/NewInvoice/InvoiceForm";
import NewClient from "./components/AddClient/NewClient";
import TimeTracking from "./components/TimeTrack/TimeTracking";
import LeftSideMenu from "./components/Navigation/LeftSideMenu";
import Layout from "./components/Fragments/Layout";
import LoginPage from "./components/Login/LoginPage";


import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import Dashboard from "./components/Dashboards/Dashboard";

//import Invoice from './components/Invoice';

function App() {
  const [userName, setUserName] = useState("a"); // Track the logged-in user

  // Handle login and save the user ID
  const handleLogin = (userId) => {
    setUserName(userId); // Set the logged-in user
  };

  return (
    <Router>
      <Routes>

        <Route path="/test" element={<Layout />}>
          <Route index element={<Dashboard />} />
          {/* Add more routes here as needed */}
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
