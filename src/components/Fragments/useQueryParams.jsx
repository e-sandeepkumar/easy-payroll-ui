import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const useQueryParams = (defaultTab = "home") => {
  const location = useLocation();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("");
  const [pageTitle, setPageTitle] = useState("");

  useEffect(() => {
    // Extract title from location.state
    if (location.state?.title) {
      setPageTitle(location.state.title);
    }

    // Extract tab from query parameters
    const queryParams = new URLSearchParams(location.search);
    let tab = queryParams.get("tab");

    // If no tab is present, navigate to the default tab
    if (!tab) {
      tab = defaultTab;
      navigate(`${location.pathname}?tab=${defaultTab}`, { state: { title: location.state?.title } });
    }

    setActiveTab(tab);
  }, [location, navigate, defaultTab]);

  return { activeTab, pageTitle };
};

export default useQueryParams;
