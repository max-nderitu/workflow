import React from 'react';
import './Security.css';

const Security1= () => {
  return (
    <div className="security-settings-container">
      <h2>Security Settings</h2>
      <p>Manage your account security and authentication.</p>

      {/* Password Section */}
      <div className="section">
        <h3>Password</h3>
        <input type="password" placeholder="Enter current password" />
        <input type="password" placeholder="New password" />
        <input type="password" placeholder="Confirm new password" />
        <button className="update-button">🔒 Update Password</button>
      </div>

      {/* 2FA Section */}
      <div className="section">
        <h3>Two-Factor Authentication</h3>
        <p>Use an authenticator app for additional security.</p>
        <button className="enable-2fa-button">Enable 2FA</button>
      </div>

      {/* Active Sessions */}
      <div className="section">
        <h3>Active Sessions</h3>

        <div className="session-box">
          <div>
            <strong>Current Session</strong><br />
            Chrome on macOS - San Francisco, CA<br />
            <span className="status current">Current</span>
          </div>
        </div>

        <div className="session-box">
          <div>
            <strong>Mobile App</strong><br />
            iPhone - San Francisco, CA<br />
            Last active: 2 hours ago
          </div>
          <button className="revoke-button">Revoke</button>
        </div>
      </div>
    </div>
  );
};

export default Security1;

