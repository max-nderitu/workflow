import React from "react";
import "./Recent.css";

const workflows = [
  { id: 6734, name: "Product Catalog Sync", status: "Running", duration: "45s", started: "2 min ago" },
  { id: 6733, name: "Customer Webhook Listener", status: "Success", duration: "12s", started: "5 min ago" },
  { id: 6732, name: "Analytics Refresh", status: "Success", duration: "1m 8s", started: "18 min ago" },
  { id: 6731, name: "Data Enrichment Pipeline", status: "Failed", duration: "2m 15s", started: "2 hrs ago" },
  { id: 6730, name: "Billing Reconciliation", status: "Success", duration: "3m 22s", started: "1 hr ago" },
];

const WorkflowTable = () => {
  return (
    <div className="workflow-container">
      <h2 className="workflow-title">Recent Workflow Runs</h2>
      <p className="workflow-subtitle">Monitor the latest workflow executions</p>

      <table className="workflow-table">
        <thead>
          <tr>
            <th>Run ID</th>
            <th>Workflow</th>
            <th>Status</th>
            <th>Duration</th>
            <th>Started</th>
          </tr>
        </thead>
        <tbody>
          {workflows.map((wf) => (
            <tr key={wf.id}>
              <td>{wf.id}</td>
              <td>{wf.name}</td>
              <td>
                <span className={`status ${wf.status.toLowerCase()}`}>
                  {wf.status}
                </span>
              </td>
              <td>{wf.duration}</td>
              <td>{wf.started}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default WorkflowTable;
