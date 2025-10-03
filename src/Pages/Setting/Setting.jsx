import React, { useState } from "react";
import "./Setting.css";

// Import individual tab components
import NotificationPreferences from "./Notification";
import Profile1 from "./Profile";
import Security1 from "./Security";
import Billing1 from "./Billing";
import Preferences1 from "./Peferences";

const Settings = () => {
  const [activeTab, setActiveTab] = useState("Profile");

  const renderActiveTab = () => {
    
    switch (activeTab) {
      case "Profile":
        return <Profile1/>;
      case "Notifications":
        return <NotificationPreferences/>;
      case "Security":
        return <Security1/>;
      case "Billing":
        return <Billing1/>;
      case "Preferences":
        return <Preferences1/>;
      default:
        return <Profile1/>;
    }
  };

  return (
     <div className="settingPage">
    <div className="settings-wrapper">
      <h2 className="settings-title">Settings</h2>
      <p className="settings-subtitle">Manage your account preferences and configuration</p>

      <div className="tab-menu">
        {["Profile", "Notifications", "Security", "Billing", "Preferences"].map((tab) => (
          <button
            key={tab}
            className={`tab-button ${activeTab === tab ? "active" : ""}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="tab-content">{renderActiveTab()}</div>
    </div></div>
  );
};

export default Settings;

