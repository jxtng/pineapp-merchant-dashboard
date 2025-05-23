import React, { useEffect, useState } from "react";
import { LineGraph, BarGraph, PieChart } from "./KPIsGraph";
import useAiAnalyticsQueries from "@/src/hooks/dashboardQueries/aiAnalyticsQueries";

interface GraphData {
  labels: string[];
  values: number[];
}

interface KPIItem {
  title: string;
  content: string;
  graphType: string;
  data: GraphData;
  current: string;
  target?: string;
  projected?: string;
}

interface KPIsSectionProps {
  validId: string | null;
}

const renderGraph = (graphType: string, kpiData: KPIItem) => {
  switch (graphType) {
    case "lineGraph":
      return (
        <LineGraph
          current={kpiData.current}
          projected={kpiData.projected || ""}
        />
      );
    case "barGraph":
      return (
        <BarGraph current={kpiData.current} target={kpiData.target || ""} />
      );
    case "pieChart":
      return (
        <PieChart current={kpiData.current} target={kpiData.target || ""} />
      );
    default:
      return <div>No Graph Available</div>;
  }
};

const KPIsSection: React.FC<KPIsSectionProps> = ({ validId }) => {
  const [kpis, setKpis] = useState<KPIItem[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const { getAiAnalytics, setAnalysis_id } = useAiAnalyticsQueries();

  useEffect(() => {
    if (validId) {
      setAnalysis_id(validId);
    }
  }, [validId, setAnalysis_id]);

  useEffect(() => {
    if (kpis || !validId) return;

    const fetchKpis = async () => {
      try {
        setLoading(true);
        setError(null);

        const { data } = await getAiAnalytics.refetch();
        const { prediction } = data.analysis;

        const kpisData: KPIItem[] = [
          {
            title: "Revenue",
            content: `Current: ${prediction.kpi_metrics.revenue.current}, Projected: ${prediction.kpi_metrics.revenue.projected}`,
            graphType: "lineGraph",
            current: prediction.kpi_metrics.revenue.current,
            projected: prediction.kpi_metrics.revenue.projected,
            data: {
              labels: ["Jan", "Feb", "Mar", "Apr", "May"],
              values: [1000000, 1100000, 1200000, 1300000, 1400000],
            },
          },
          {
            title: "Profit Margin",
            content: `Current: ${prediction.kpi_metrics.profit_margin.current}, Target: ${prediction.kpi_metrics.profit_margin.target}`,
            graphType: "barGraph",
            current: prediction.kpi_metrics.profit_margin.current,
            target: prediction.kpi_metrics.profit_margin.target,
            data: {
              labels: ["Q1", "Q2", "Q3", "Q4"],
              values: [10, 15, 20, 25],
            },
          },
          {
            title: "Customer Retention",
            content: `Current: ${prediction.kpi_metrics.customer_retention.current}, Target: ${prediction.kpi_metrics.customer_retention.target}`,
            graphType: "pieChart",
            current: prediction.kpi_metrics.customer_retention.current,
            target: prediction.kpi_metrics.customer_retention.target,
            data: {
              labels: ["Retention", "Churn"],
              values: [75, 25],
            },
          },
        ];

        setKpis(kpisData);
      } catch (error) {
        console.error("Error fetching KPIs:", error);
        setError("Error fetching KPIs. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchKpis();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [validId, kpis]);

  if (loading) {
    return <div>Loading KPIs...</div>;
  }

  if (error) {
    return <div>{error}</div>;
  }

  if (!kpis) {
    return <div>No KPIs available.</div>;
  }

  return (
    <div>
      {kpis.map((kpi, index) => (
        <div key={index}>
          <h3>{kpi.title}</h3>
          <p>{kpi.content}</p>
          {renderGraph(kpi.graphType, kpi)}
        </div>
      ))}
    </div>
  );
};

export default KPIsSection;
