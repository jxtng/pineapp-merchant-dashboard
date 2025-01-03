// components/KPIsGraph.tsx
import React from "react";
import { Line } from "react-chartjs-2";
import { Bar } from "react-chartjs-2";
import { Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  BarElement,
  ArcElement,
} from "chart.js";

// Register required Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

// Line Graph Component
export const LineGraph: React.FC = () => {
  const data = {
    labels: ["January", "February", "March", "April", "May"],
    datasets: [
      {
        label: "Revenue Trend",
        data: [2500000, 2600000, 2700000, 2800000, 3200000],
        borderColor: "rgba(75, 192, 192, 1)",
        backgroundColor: "rgba(75, 192, 192, 0.2)",
        tension: 0.4,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: "top" as const,
      },
      title: {
        display: true,
        text: "Projected Growth Rate: (Line graph over the next 12 months).",
      },
    },
  };

  return <Line data={data} options={options} />;
};

// Bar Graph Component
export const BarGraph: React.FC = () => {
  const data = {
    labels: [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ],
    datasets: [
      {
        label: "Monthly Revenue Targets (₦)",
        data: [
          2700000, 2800000, 2900000, 3000000, 3100000, 3200000, 3300000, 3400000,
          3500000, 3600000, 3700000, 3800000,
        ],
        backgroundColor: "#7B61FF",
        borderWidth: 1,
        barPercentage: 0.2, 
        categoryPercentage: 0.6,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: "top" as const,
      },
      title: {
        display: true,
        text: "Revenue Trends: (Bar graph comparing past and predicted revenue).",
      },
    },
    scales: {
      x: {
        ticks: {
          autoSkip: false, 
        },
      },
      y: {
        beginAtZero: true,
      },
    },
  };

  return <Bar data={data} options={options} />;
};

// Pie Chart Component
export const PieChart: React.FC = () => {
  const data = {
    labels: [
      "Revenue Total Income (₦53k)",
      "Cost of Goods Sold (₦5.5k)",
      "Operating Expenses (₦2.3k)",
      "Net Profit (₦19.2k)",
    ],
    datasets: [
      {
        label: "Financial Breakdown",
        data: [53000, 5500, 2300, 19200], 
        backgroundColor: [
          "#FFD200", 
          "#F68D2B", 
          "#344BFD", 
          "#F4A79D", 
        ],
        hoverOffset: 4,
        borderWidth: 2, 
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false, 
    plugins: {
      legend: {
        position: "top" as const,
      },
      title: {
        display: true,
        text: "Profit Margins: (Pie chart).",
      },
      tooltip: {
        callbacks: {
          label: function (tooltipItem: any) {
            return `${tooltipItem.label}: ₦${tooltipItem.raw}`; 
          },
        },
      },
    },
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center", 
        alignItems: "center",
        height: "100%", 
        width: "100%",
      }}
    >
      <div style={{ width: "500px", height: "500px" }}>
        <Pie data={data} options={options} />
      </div>
    </div>
  );
};
