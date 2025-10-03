import React from 'react';
import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, Title, Tooltip, Legend, LineElement, CategoryScale, LinearScale } from 'chart.js';
import './Line.css';

// Register the chart components
ChartJS.register(Title, Tooltip, Legend, LineElement, CategoryScale, LinearScale);

const PerformanceAnalytics = () => {
  // Chart data and options
  const data = {
    labels: ['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    datasets: [
      {
        label: 'Workflow Execution',
        data: [3000, 2500, 2000, 1500, 3000, 3500, 4000],
        borderColor: 'rgba(54, 162, 235, 1)',
        backgroundColor: 'rgba(54, 162, 235, 0.2)',
        fill: true,
        tension: 0.4,
      },
      {
        label: 'System Metrics',
        data: [1000, 1500, 1200, 800, 1100, 1300, 1500],
        borderColor: 'rgba(153, 102, 255, 1)',
        backgroundColor: 'rgba(153, 102, 255, 0.2)',
        fill: true,
        tension: 0.4,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: 'Performance Analytics',
      },
    },
    scales: {
      x: {
        title: {
          display: true,
          text: 'Months',
        },
      },
      y: {
        title: {
          display: true,
          text: 'Metrics',
        },
        beginAtZero: true,
      },
    },
  };

  return (
    <div className="performance-analytics">
      <div className="tabs">
        <button className="tab-button active">Workflows</button>
        <button className="tab-button">Sales</button>
        <button className="tab-button">Views</button>
      </div>
      <div className="chart-container">
        <Line data={data} options={options} />
      </div>
    </div>
  );
};

export default PerformanceAnalytics;