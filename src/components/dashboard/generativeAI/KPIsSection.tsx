// pages/kpis.tsx
import React, { useState, useEffect } from "react";
import { LineGraph, BarGraph, PieChart } from "./KPIsGraph"; // Updated import

interface KPIItem {
  title: string;
  content: string;
  graphType?: string;
}

interface JSONData {
  kpis: KPIItem[];
}

// Render graph dynamically based on graphType
const renderGraph = (graphType: string | undefined) => {
  switch (graphType) {
    case "lineGraph":
      return <LineGraph />;
    case "barGraph":
      return <BarGraph />;
    case "pieChart":
      return <PieChart />;
    default:
      return <div>No Graph</div>;
  }
};

const KPIsSection: React.FC = () => {
  const [jsonData, setJsonData] = useState<JSONData | null>(null);

  useEffect(() => {
    // Fetch data from the JSON file or API endpoint
    fetch("/data/viewGeneratedResult.json") // Adjust path as necessary
      .then((response) => response.json())
      .then((data) => {
        setJsonData(data); // Set the fetched data in the state
      })
      .catch((error) => {
        console.error("Error fetching data:", error);
      });
  }, []);

  if (!jsonData) {
    return <div>Loading...</div>;
  }

  const { kpis } = jsonData;

  return (
    <div className="w-full max-w-6xl mx-auto p-8 bg-[#FCFCFC] mt-10 rounded-lg border border-[#008B4D3D]">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl font-semibold">Key Performance Indicators (KPIs)</h2>
        <div className="h-[36px] w-[36px] flex justify-center items-center bg-[#008B4D] rounded-full">
          <img src="/icons/aiCardIcon.svg" alt="Icon" />
        </div>
      </div>

      {/* Render KPI Items */}
      {kpis.map((kpi, index) => (
        <div key={index} className="flex flex-col items-start border-t border-[#008B4D21] pt-6">
          <h3 className="text-xl font-semibold mb-2">{kpi.title}</h3>
          <p className="text-lg mb-4">{kpi.content}</p>
          <div className="w-full">{renderGraph(kpi.graphType)}</div>
        </div>
      ))}
    </div>
  );
};

export default KPIsSection;
