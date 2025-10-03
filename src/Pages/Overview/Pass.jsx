import React, { useState } from 'react';
import './Pass.css';

const WorkflowTable = () => {
  const [workflowData] = useState([
    { id: 5734, workflow: 'Product Catalog Sync', started: '22 Jun 2025, 10:48', duration: '45.2s', status: 'Running', error: 'None' },
    { id: 6733, workflow: 'Customer Webhook Listener', started: '22 Jun 2025, 10:12', duration: '30s', status: 'Success', error: 'None' },
    { id: 6732, workflow: 'Data Enrichment Pipeline', started: '22 Jun 2025, 09:45', duration: '2m 15s', status: 'Success', error: 'None' },
    { id: 6731, workflow: 'Analytics Refresh', started: '22 Jun 2025, 09:30', duration: '1m 8s', status: 'Success', error: 'None' },
    { id: 6730, workflow: 'Billing Reconciliation', started: '22 Jun 2025, 09:15', duration: '3m 22s', status: 'Success', error: 'None' },
    { id: 6729, workflow: 'Inventory Level Sync', started: '22 Jun 2025, 08:58', duration: '45s', status: 'Failed', error: 'HTTP Error 404: Not Found' },
    { id: 6728, workflow: 'KYC Data Update', started: '22 Jun 2025, 08:45', duration: '1m 12s', status: 'Success', error: 'None' },
    { id: 6727, workflow: 'Monthly Log Archiver', started: '22 Jun 2025, 08:30', duration: '4m 33s', status: 'Success', error: 'None' },
  ]);

  return (
    <div className="workflow-table">
      <h1>Recent Workflow Runs</h1>
      <table>
        <thead>
          <tr>
            <th>Run ID</th>
            <th>Workflow</th>
            <th>Started</th>
            <th>Duration</th>
            <th>Status</th>
            <th>Error</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {workflowData.map((workflow) => (
            <tr key={workflow.id}>
              <td>{workflow.id}</td>
              <td>{workflow.workflow}</td>
              <td>{workflow.started}</td>
              <td>{workflow.duration}</td>
              <td className={`status ${workflow.status.toLowerCase()}`}>{workflow.status}</td>
              <td>{workflow.error}</td>
              <td>
                <button>View Details</button>
                <button>Re-run</button>
                <button>Cancel</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default WorkflowTable;
