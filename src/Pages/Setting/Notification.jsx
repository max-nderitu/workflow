import React, { useState } from "react";
import "./Notification.css";
import { FaEnvelope, FaBell, FaMobileAlt, FaLock } from "react-icons/fa";
import { MdCheckCircle, MdError } from "react-icons/md";

const NotificationPreferences = () => {
  const [preferences, setPreferences] = useState({
    email: true,
    push: false,
    sms: false,
    workflowSuccess: true,
    workflowFailure: true,
    weeklyReports: true,
    securityAlerts: true,
  });

  const togglePreference = (key) => {
    setPreferences((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSave = () => {
    alert("Preferences saved ✅");
    console.log(preferences);
  };

  return (
    <div className="notification-card">
      <h2>Notification Preferences</h2>
      <p className="subtitle">
        Choose how you want to be notified about important events
      </p>
<div className="encouter">
      <div className="section">
        <h3>Notification Channels</h3>
 <div className="section2">
        <div className="pref-row">
          <div className="pref-main">
            <FaEnvelope className="icon" />
            <div className="pref-info">
              <strong>Email Notifications</strong>
              <p>Receive notifications via email</p>
            </div>
          </div>
          <label className="switch">
            <input
              type="checkbox"
              checked={preferences.email}
              onChange={() => togglePreference("email")}
            />
            <span className="slider"></span>
          </label>
        </div>

        <div className="pref-row">
          <div className="pref-main">
            <FaBell className="icon" />
            <div className="pref-info">
              <strong>Push Notifications</strong>
              <p>Receive browser push notifications</p>
            </div>
          </div>
          <label className="switch">
            <input
              type="checkbox"
              checked={preferences.push}
              onChange={() => togglePreference("push")}
            />
            <span className="slider"></span>
          </label>
        </div>

        <div className="pref-row">
          <div className="pref-main">
            <FaMobileAlt className="icon" />
            <div className="pref-info">
              <strong>SMS Notifications</strong>
              <p>Receive text message alerts</p>
            </div>
          </div>
          <label className="switch">
            <input
              type="checkbox"
              checked={preferences.sms}
              onChange={() => togglePreference("sms")}
            />
            <span className="slider"></span>
          </label>
        </div>
      </div></div>

      <div className="section">
        <h3>Event Notifications</h3>
<div className="section2">
        <div className="pref-row">
          <div className="pref-main">
            <MdCheckCircle className="icon" />
            <div className="pref-info">
              <strong>Workflow Success</strong>
              <p>When workflows complete successfully</p>
            </div>
          </div>
          <label className="switch">
            <input
              type="checkbox"
              checked={preferences.workflowSuccess}
              onChange={() => togglePreference("workflowSuccess")}
            />
            <span className="slider"></span>
          </label>
        </div>

        <div className="pref-row">
          <div className="pref-main">
            <MdError className="icon" />
            <div className="pref-info">
              <strong>Workflow Failure</strong>
              <p>When workflows fail or encounter errors</p>
            </div>
          </div>
          <label className="switch">
            <input
              type="checkbox"
              checked={preferences.workflowFailure}
              onChange={() => togglePreference("workflowFailure")}
            />
            <span className="slider"></span>
          </label>
        </div>

        <div className="pref-row">
          <div className="pref-main">
            <FaBell className="icon" />
            <div className="pref-info">
              <strong>Weekly Reports</strong>
              <p>Weekly summary of workflow performance</p>
            </div>
          </div>
          <label className="switch">
            <input
              type="checkbox"
              checked={preferences.weeklyReports}
              onChange={() => togglePreference("weeklyReports")}
            />
            <span className="slider"></span>
          </label>
        </div>

        <div className="pref-row">
          <div className="pref-main">
            <FaLock className="icon" />
            <div className="pref-info">
              <strong>Security Alerts</strong>
              <p>Important security and account notifications</p>
            </div>
          </div>
          <label className="switch">
            <input
              type="checkbox"
              checked={preferences.securityAlerts}
              onChange={() => togglePreference("securityAlerts")}
            />
            <span className="slider"></span>
          </label>
        </div>
      </div>
</div>
      <button className="save-btn" onClick={handleSave}>
        Save Preferences
      </button>
    </div></div>
  );
};

export default NotificationPreferences;
