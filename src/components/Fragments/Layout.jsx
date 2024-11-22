import React, { useState } from "react";
import Header from "./Header";
import Sidebar from "./Sidebar";
import { Outlet, useLocation } from "react-router-dom";
import Footer from "./Footer";

const Layout = () => {
  const [isSidebarVisible, setIsSidebarVisible] = useState(true);
 const location = useLocation();
  // Retrieve the page title from location.state
    const pageTitle = location.state?.title || "Pommala Services";

  const toggleSidebar = () => {
    setIsSidebarVisible((prev) => !prev);
  };

  return (
    <div className="flex h-screen">
      {isSidebarVisible && <Sidebar />}
      <div className="flex-1 flex flex-col">
        <Header toggleSidebar={toggleSidebar} />
        <main className="flex-1 bg-gray-100 p-6">
          {/* Page Content Goes Here */}
          <Outlet />
        </main>
        {/* Footer */}
              <Footer />
      </div>

    </div>
  );
};

export default Layout;
