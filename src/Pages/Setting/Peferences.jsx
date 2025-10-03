import React, { useState } from "react";
import "./Preferences.css";

const Preferences1 = () => {
  const [theme, setTheme] = useState("Light");
  const [language, setLanguage] = useState("English");
  const [analytics, setAnalytics] = useState(true);
  const [marketing, setMarketing] = useState(false);

  const handleExport = () => {
    alert("Exporting Data...");
  };

  const handleDelete = () => {
    if (
      window.confirm(
        "Permanently delete your account and all associated data. This action cannot be undone. Are you sure?"
      )
    ) {
      alert("Account Deleted");
    }
  };

  return (
    <div className="preferences-container">
      <h2>Application Preferences</h2>
      <p className="subtitle">Customize your application experience</p>

      <div className="section">
        <label className="section-title">Appearance</label>
        <label htmlFor="theme">Theme</label>
        <select
          id="theme"
          value={theme}
          onChange={(e) => setTheme(e.target.value)}
        >
          <option>Light</option>
          <option>Dark</option>
        </select>
      </div>

      <div className="section">
        <label htmlFor="language">Language</label>
        <select
          id="language"
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
        >
          <option>English</option>
          <option>Spanish</option>
          <option>French</option>
        </select>
      </div>

      <div className="section">
        <label className="section-title">Data & Privacy</label>

        <div className="toggle-row">
          <label>Analytics & Usage Data</label>
          <span className="description">Help improve our product by sharing usage data</span>
          <label className="switch">
            <input
              type="checkbox"
              checked={analytics}
              onChange={() => setAnalytics(!analytics)}
            />
            <span className="slider"></span>
          </label>
        </div>

        <div className="toggle-row">
          <label>Marketing Communications</label>
          <span className="description">Receive product updates and marketing emails</span>
          <label className="switch">
            <input
              type="checkbox"
              checked={marketing}
              onChange={() => setMarketing(!marketing)}
            />
            <span className="slider"></span>
          </label>
        </div>
      </div>

      <div className="section">
        <label className="section-title">Data Export</label>
        <span className="description">
          Export your data including workflows, logs, and account information.
        </span>
        <button className="btn-export" onClick={handleExport}>
          Export Data
        </button>
      </div>

      <div className="danger-zone">
        <label className="section-title danger">Danger Zone</label>
        <label className="danger-text">Delete Account</label>
        <p className="danger-desc">
          Permanently delete your account and all associated data. This action cannot be undone.
        </p>
        <button className="btn-delete" onClick={handleDelete}>
          Delete Account
        </button>
      </div>

      <button className="btn-save">Save Preferences</button>
    </div>
  );
};

export default Preferences1;