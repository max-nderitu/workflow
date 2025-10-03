import React from "react";
import "./Billing.css";

const Billing1 = () => {
  return (
    <div className="billing-container">
      <h2 className="title">Billing & Subscription</h2>
      <p className="subtitle">Manage your subscription and billing information</p>

      <section className="current-plan">
        <h3>Current Plan</h3>
        <div className="plan-box">
          <div className="plan-info">
            <strong>Pro Plan</strong>
            <p>$29/month · Billed monthly · Next billing: Jan 15, 2025</p>
          </div>
          <span className="status active">Active</span>
        </div>
        <div className="buttons">
          <button className="btn secondary">Change Plan</button>
          <button className="btn secondary">Cancel Subscription</button>
        </div>
      </section>

      <section className="payment-method">
        <h3>Payment Method</h3>
        <div className="card-info">
          <span>•••• •••• •••• 4242</span>
          <span className="default-label">Default</span>
          <p className="expiry">Expires 12/2027</p>
        </div>
        <div className="buttons">
          <button className="btn secondary small">Update Card</button>
          <button className="btn secondary small">Add Payment Method</button>
        </div>
      </section>

      <section className="billing-history">
        <h3>Billing History</h3>
        <div className="billing-item">
          <div>
            <strong>Dec 15, 2024</strong>
            <p>Pro Plan - Monthly</p>
          </div>
          <span className="amount">$29.00</span>
          <button className="download-btn" aria-label="Download invoice"></button>
        </div>
        <div className="billing-item">
          <div>
            <strong>Nov 15, 2024</strong>
            <p>Pro Plan - Monthly</p>
          </div>
          <span className="amount">$29.00</span>
          <button className="download-btn" aria-label="Download invoice"></button>
        </div>
      </section>
    </div>
  );
};

export default Billing1;