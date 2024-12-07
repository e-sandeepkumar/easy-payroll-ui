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
import Transaction from "./components/Transactions/Transaction";
import Applications from "./components/Apps/Applications";
import Budget from "./components/Budgets/Budget";
import Commerce from "./components/Commerces/Commerce";
import CustomersAndLeads from "./components/CustomersLeads/CustomersAndLeads";
import Expense from "./components/Expenses/Expense";
import LendingAndBanking from "./components/LendingBanking/LendingAndBanking";
import MyAccountant from "./components/MyAccountants/MyAccountant";
import Payroll from "./components/Payrolls/Payroll";
import Report from "./components/Reports/Report";
import Sale from "./components/Sales/Sale";
import Tax from "./components/Taxes/Tax";
import Time from "./components/Times/Time";
import SalesInvoiceForm from "./components/Sales/SalesInvoiceForm";
import ImportInvoicesPage from "./components/Sales/ImportInvoicesPage";
import EstimateForm from "./components/Sales/EstimateForm";
import NewCustomer from "./components/CustomersLeads/NewCustomer";
import ImportCustomers from "./components/CustomersLeads/ImportCustomers";
import EmployeeProfile from "./components/Payrolls/EmployeeProfile";
import ContractorDetails from "./components/Payrolls/ContractorDetails";
import ExpensePage from "./components/Payrolls/ExpensePage";
import BudgetDetails from "./components/Budgets/BudgetDetails";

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

        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="/transactions" element={<Transaction />} />
          <Route path="/sales" element={<Sale />} />
          <Route path="/expense" element={<Expense />} />
          <Route path="/cutomLeads" element={<CustomersAndLeads />} />
          <Route path="/report" element={<Report />} />
          <Route path="/payroll" element={<Payroll />} />
          <Route path="/time" element={<Time />} />
          <Route path="/budget" element={<Budget />} />
          <Route path="/taxes" element={<Tax />} />
          <Route path="/myAcc" element={<MyAccountant />} />
          <Route path="/lendBank" element={<LendingAndBanking />} />
          <Route path="/commerce" element={<Commerce />} />
          <Route path="/app" element={<Applications />} />

          {/* Popup page from sales page */}
          <Route path="/popup/:type" element={<SalesInvoiceForm />} />
          <Route path="/popup/importInvoicePage" element={<ImportInvoicesPage />} />
          <Route path="/popup/estimateForm" element={<EstimateForm />} />

          <Route path="/new-customer" element={<NewCustomer />} />
          <Route path="/import-customers" element={<ImportCustomers />} />

          <Route path="/profile/:id" element={<EmployeeProfile />} />
          <Route path="/contractor/:name" element={<ContractorDetails />} />
          <Route path="/expensePopup" element={<ExpensePage />} />

          <Route path="/budget-details" element={<BudgetDetails />} />

          {/* Add more routes here as needed */}
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
