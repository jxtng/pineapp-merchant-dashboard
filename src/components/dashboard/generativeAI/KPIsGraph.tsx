import React, { useEffect, useState, useRef } from "react";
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

const useOnScreen = (ref: React.RefObject<HTMLDivElement>, threshold = 0.1) => {
  const [isIntersecting, setIntersecting] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIntersecting(entry.isIntersecting);
      },
      { threshold }
    );

    if (ref.current) observer.observe(ref.current);

    return () => observer.disconnect();
  }, [ref, threshold]);

  return isIntersecting;
};

export const LineGraph: React.FC<{ current: string; projected: string }> = ({
  current,
  projected,
}) => {
  const chartRef = useRef<HTMLDivElement>(null);
  const isOnScreen = useOnScreen(chartRef);

  const data = {
    labels: ["Current", "Projected"],
    datasets: [
      {
        label: "Revenue Trend",
        data: [
          parseFloat(current.replace(/[^\d.]/g, "")),
          parseFloat(projected.replace(/[^\d.]/g, "")),
        ],
        borderColor: "rgba(75, 192, 192, 1)",
        backgroundColor: "rgba(75, 192, 192, 0.4)",
        tension: 0.4,
        pointRadius: 6,
        pointHoverRadius: 12,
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
        text: "Projected Revenue Growth",
        font: {
          size: 24,
        },
      },
      tooltip: {
        callbacks: {
          label: (context: any) =>
            ` ${context.label}: $${context.raw.toLocaleString()}`,
        },
      },
    },
    animation: {
      duration: 2000,
      easing: "easeInOutQuart",
    },
    hover: {
      mode: "index",
      animationDuration: 800,
    },
    scales: {
      x: {
        ticks: {
          font: {
            size: 16,
          },
        },
      },
      y: {
        beginAtZero: true,
        ticks: {
          font: {
            size: 16,
          },
        },
      },
    },
  };

  return (
    <div ref={chartRef} style={{ width: "800px", height: "500px", margin: "0 auto" }}>
      {isOnScreen && <Line data={data} />}
    </div>
  );
};

export const BarGraph: React.FC<{ current: string; target: string }> = ({
  current,
  target,
}) => {
  const chartRef = useRef<HTMLDivElement>(null);
  const isOnScreen = useOnScreen(chartRef);

  const data = {
    labels: ["Current", "Target"],
    datasets: [
      {
        label: "Profit Margin",
        data: [
          parseFloat(current.replace(/[^\d.]/g, "")),
          parseFloat(target.replace(/[^\d.]/g, "")),
        ],
        backgroundColor: "#7B61FF",
        hoverBackgroundColor: "#A482FF",
        borderWidth: 1,
        barPercentage: 0.4,
        categoryPercentage: 0.8,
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
        text: "Profit Margin Comparison",
        font: {
          size: 24,
        },
      },
      tooltip: {
        callbacks: {
          label: (context: any) =>
            ` ${context.label}: ${context.raw.toLocaleString()}%`,
        },
      },
    },
    animation: {
      duration: 2500,
      easing: "easeOutCubic",
    },
    hover: {
      animationDuration: 1200,
    },
    scales: {
      x: {
        ticks: {
          font: {
            size: 16,
          },
        },
      },
      y: {
        beginAtZero: true,
        ticks: {
          font: {
            size: 16,
          },
        },
      },
    },
  };

  return (
    <div ref={chartRef} style={{ width: "800px", height: "500px", margin: "0 auto" }}>
      {isOnScreen && <Bar data={data} />}
    </div>
  );
};

export const PieChart: React.FC<{ current: string; target: string }> = ({
  current,
  target,
}) => {
  const chartRef = useRef<HTMLDivElement>(null);
  const isOnScreen = useOnScreen(chartRef);

  const data = {
    labels: [`Current: ${current}`, `Target: ${target}`],
    datasets: [
      {
        label: "Customer Retention",
        data: [
          parseFloat(current.replace(/[^\d.]/g, "")),
          parseFloat(target.replace(/[^\d.]/g, "")),
        ],
        backgroundColor: ["#FFD200", "#F68D2B"],
        hoverBackgroundColor: ["#FFE666", "#FFA055"],
        hoverOffset: 20,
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
        text: "Customer Retention Breakdown",
        font: {
          size: 24,
        },
      },
      tooltip: {
        callbacks: {
          label: (tooltipItem: any) =>
            ` ${tooltipItem.label}: ${tooltipItem.raw}%`,
        },
      },
    },
    animation: {
      duration: 3000,
      easing: "easeInOutQuad",
      animateRotate: true,
    },
    hover: {
      mode: "dataset",
      animationDuration: 1500,
    },
  };

  return (
    <div
      ref={chartRef}
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100%",
        width: "100%",
      }}
    >
      {isOnScreen && (
        <div style={{ width: "600px", height: "600px" }}>
          <Pie data={data} />
        </div>
      )}
    </div>
  );
};
