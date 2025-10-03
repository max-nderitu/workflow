import React from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { name: "Product Sync", value: 35, runs: 1750, color: "#6366F1" }, // Indigo
  { name: "Data Processing", value: 25, runs: 1250, color: "#3B82F6" }, // Blue
  { name: "Notifications", value: 20, runs: 1000, color: "#10B981" }, // Green
  { name: "Analytics", value: 15, runs: 750, color: "#F59E0B" }, // Yellow/Orange
  { name: "Other", value: 5, runs: 250, color: "#EF4444" }, // Red
];

export default function AnalticFlow1() {
  return (
    <div className="workflow-container">
      {/* Pie Chart */}
      <div className="chart-card">
        <h2 className="chart-title">Workflow Distribution</h2>
        <p className="chart-subtitle">Execution breakdown by workflow type</p>
        <ResponsiveContainer width="100%" height={250}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              outerRadius={90}
              label={({ name, value }) => `${name}: ${value}%`}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Top Workflows */}
      <div className="chart-card">
        <h2 className="chart-title">Top Performing Workflows</h2>
        <p className="chart-subtitle">Most executed workflows this month</p>

        <ul className="workflow-list">
          {data.map((item, idx) => (
            <li key={idx} className="workflow-item">
              <span
                className="dot"
                style={{ backgroundColor: item.color }}
              ></span>
              <span className="workflow-name">{item.name}</span>
              <span className="workflow-percent">{item.value}%</span>
              <span className="workflow-runs">{item.runs} runs</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
