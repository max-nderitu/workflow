import React from "react";
import"./Website.css"
import {
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  LabelList,
} from "recharts";

const errorTypes = [
  { name: "Timeout", errors: 45, percent: 35 },
  { name: "API Error", errors: 32, percent: 25 },
  { name: "Data Validation", errors: 28, percent: 22 },
  { name: "Network", errors: 15, percent: 12 },
  { name: "Other", errors: 8, percent: 6 },
];

const errorTrends = [
  { month: "Jan", errors: 200 },
  { month: "Feb", errors: 160 },
  { month: "Mar", errors: 100 },
  { month: "Apr", errors: 130 },
  { month: "May", errors: 70 },
  { month: "Jun", errors: 90 },
  { month: "Jul", errors: 90 },
];

export default function ErrorDashboard() {
  return (
    <div className="error-container">
      {/* Error Types */}
      <div className="error-card">
        <h2 className="error-title">Error Types</h2>
        <p className="error-subtitle">Most common error categories</p>

        <ResponsiveContainer width="100%" height={250}>
          <BarChart
            data={errorTypes}
            layout="vertical"
            margin={{ top: 10, right: 20, left: 40, bottom: 10 }}
          >
            <XAxis type="number" hide />
            <YAxis type="category" dataKey="name" />
            <Tooltip />
            <Bar dataKey="errors" fill="#EF4444" radius={[0, 4, 4, 0]}>
              <LabelList
                dataKey="errors"
                position="right"
                formatter={(val, entry) => `${val} errors (${entry.percent}%)`}
              />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Error Trends */}
      <div className="error-card">
        <h2 className="error-title">Error Trends</h2>
        <p className="error-subtitle">Error rate over time</p>

        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={errorTrends}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="errors"
              stroke="#EF4444"
              strokeWidth={3}
              dot={{ r: 4, fill: "#EF4444" }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

