import React from "react";
import { FiDatabase, FiPlus } from "react-icons/fi"; // database + plus icon
import "./NoTemplate.css";

const NoTemplates = () => {
  return (
    <div className="no-templates-container">
      <div className="no-templates-icon">
        <FiDatabase size={48} color="#888" />
      </div>
      <h2 className="no-templates-title">No Templates Yet</h2>
      <p className="no-templates-desc">
        Create reusable workflow templates to speed up your automation.
      </p>
      <button className="create-template-btn">
        <FiPlus size={16} style={{ marginRight: "6px" }} />
        Create Template
      </button>
    </div>
  );
};

export default NoTemplates;
