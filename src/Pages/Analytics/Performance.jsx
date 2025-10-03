import React from "react";
import"./Performance.css"
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const data = [
  { month: "Jan", value: 4000, duration: 45 },
  { month: "Feb", value: 3000, duration: 42 },
  { month: "Mar", value: 5200, duration: 38 },
  { month: "Apr", value: 2000, duration: 40 },
  { month: "May", value: 2500, duration: 37 },
  { month: "Jun", value: 3200, duration: 35 },
  { month: "Jul", value: 4100, duration: 34 },
];

export default function Performance() {
  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-bold mb-6">Analytics Dashboard</h1>

      {/* Top Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Line Area Chart */}
        <div className="bg-white shadow rounded-2xl p-4">
          <h2 className="text-lg font-semibold mb-2">Monthly Trends</h2>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="value"
                stroke="#6366F1"
                fill="#A5B4FC"
                strokeWidth={2}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Bar Chart */}
        <div className="bg-white shadow rounded-2xl p-4">
          <h2 className="text-lg font-semibold mb-2">Monthly Stats</h2>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="value" fill="#10B981" />
              <Bar dataKey="duration" fill="#EF4444" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Execution Duration Chart */}
      <div className="mt-6 bg-white shadow rounded-2xl p-4">
        <h2 className="text-lg font-semibold mb-2">Average Execution Duration</h2>
        <p className="text-gray-500 text-sm mb-4">
          Performance trends over time
        </p>
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="duration"
              stroke="#3B82F6"
              strokeWidth={3}
              dot={{ r: 5, strokeWidth: 2 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}