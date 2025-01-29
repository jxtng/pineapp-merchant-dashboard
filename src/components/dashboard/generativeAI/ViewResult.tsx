"use client";

import {
  AwaitedReactNode,
  JSXElementConstructor,
  Key,
  ReactElement,
  ReactNode,
  ReactPortal,
  useEffect,
  useState,
} from "react";
import { useRouter } from "next/navigation";
import { AiAnalyticsResponse, AiAnalyticsQueryTypes } from "@/src/api/types";
import useAiAnalyticsQueries from "@/src/hooks/dashboardQueries/aiAnalyticsQueries";
import { getSelectedId } from "./AnalyticsHistoryPage";
import {
  AiOutlineUsergroupAdd,
  AiOutlineAreaChart,
  AiOutlineDollarCircle,
  AiOutlineRise,
  AiOutlineSafety,
  AiOutlineAppstoreAdd,
  AiOutlineThunderbolt,
} from "react-icons/ai";
import { motion } from "framer-motion";
import KPIsSection from "./KPIsSection";
import AIBotSummary from "./AIBotSumarry";

const ViewResultPageComponent = () => {
  const router = useRouter();
  const id = getSelectedId();
  const { getAiAnalytics, setAnalysis_id } = useAiAnalyticsQueries();
  const [validId, setValidId] = useState<string | null>(null);

  useEffect(() => {
    if (id) {
      setValidId(id);
      setAnalysis_id(id);
    }
  }, [id, setAnalysis_id]);

  const { data, isLoading, error } = getAiAnalytics;

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
        <p className="text-lg text-gray-600">Loading AI Analytics...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
        <p className="text-lg text-red-600">Error fetching data.</p>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
        <p className="text-lg text-gray-600">
          No data found for this analysis.
        </p>
      </div>
    );
  }

  const { merchant, prediction, createdAt } = data.analysis;

  return (
    <>
      <span
        className="flex-start text-[#D0342C] lg:text-xl md:text-md sm:text-sm w-[91px] cursor-pointer transition-all duration-300 transform hover:scale-105"
        onClick={() => router.back()}
      >
        &lt; Back
      </span>
      <div className="w-full flex flex-col items-center min-h-screen bg-[#EDFEF60D] p-6">
        <div className="p-8 w-full max-w-6xl">
          <h1 className="font-[500] text-[24px] leading-[36px] tracking-[-0.005em] text-center">
            AI-Powered Business Insights for {merchant.name}
          </h1>
          <p className="font-[500] text-[16px] italic leading-[24px] text-center text-gray-600 mt-4">
            Date: {new Date(createdAt).toLocaleDateString()}
          </p>
        </div>

        <motion.div
          className="bg-[#FCFCFC] mt-6 p-8 rounded-lg w-full max-w-6xl border border-[#008B4D21]"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="space-y-4">
            <p className="text-lg border border-[#008B4D21] bg-[#FFFFFF33] rounded-[100px] pt-[18px] pb-[18px] pr-[24px] pl-[24px]">
              Business Name: {merchant.name}
            </p>
            <p className="text-lg border border-[#008B4D21] bg-[#FFFFFF33] rounded-[100px] pt-[18px] pb-[18px] pr-[24px] pl-[24px]">
              Industry: {merchant.category.name}
            </p>
            <p className="text-lg border border-[#008B4D21] bg-[#FFFFFF33] rounded-[100px] pt-[18px] pb-[18px] pr-[24px] pl-[24px]">
              Location: {merchant.address}
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-2 gap-[30px] mt-10 w-full mx-auto">
          <div className="bg-[#FCFCFC] border border-[#008B4D3D] p-6 rounded-md transition-transform transform hover:scale-105 hover:shadow-lg">
            <h3 className="text-xl font-semibold flex items-center">
              <AiOutlineUsergroupAdd
                style={{
                  color: "#008B4D",
                  marginRight: "8px",
                  fontSize: "28px",
                }}
                className="transition-transform transform hover:scale-125"
              />
              Customer Retention
            </h3>
            <ul className="list-disc pl-5">
              <li>
                Current: {prediction.kpi_metrics.customer_retention.current}
              </li>
              <li>
                Target: {prediction.kpi_metrics.customer_retention.target}
              </li>
            </ul>
          </div>

          <div className="bg-[#FCFCFC] border border-[#008B4D3D] p-6 rounded-md transition-transform transform hover:scale-105 hover:shadow-lg">
            <h3 className="text-xl font-semibold flex items-center">
              <AiOutlineAreaChart
                style={{
                  color: "#008B4D",
                  marginRight: "8px",
                  fontSize: "28px",
                }}
                className="transition-transform transform hover:scale-125"
              />
              Profit Margin
            </h3>
            <ul className="list-disc pl-5">
              <li>Current: {prediction.kpi_metrics.profit_margin.current}</li>
              <li>Target: {prediction.kpi_metrics.profit_margin.target}</li>
            </ul>
          </div>

          <div className="bg-[#FCFCFC] border border-[#008B4D3D] p-6 rounded-md transition-transform transform hover:scale-105 hover:shadow-lg">
            <h3 className="text-xl font-semibold flex items-center">
              <AiOutlineDollarCircle
                style={{
                  color: "#008B4D",
                  marginRight: "8px",
                  fontSize: "28px",
                }}
                className="transition-transform transform hover:scale-125"
              />
              Revenue
            </h3>
            <ul className="list-disc pl-5">
              <li>Current: {prediction.kpi_metrics.revenue.current}</li>
              <li>Projected: {prediction.kpi_metrics.revenue.projected}</li>
            </ul>
          </div>
        </div>

        <div className="bg-[#FCFCFC] mt-10 p-8 rounded-lg w-full max-w-6xl border border-[#008B4D21] transition-transform transform hover:scale-105 hover:shadow-lg">
          <h2 className="text-xl font-semibold mb-4 flex items-center">
            <AiOutlineRise
              style={{ color: "#008B4D", marginRight: "8px", fontSize: "28px" }}
              className="transition-transform transform hover:scale-125"
            />
            Growth Predictions
          </h2>
          <p>
            Projected Growth: {prediction.growth_predictions.projected_growth}
          </p>
          <p>Revenue Range: {prediction.growth_predictions.revenue_range}</p>
          <p>
            Daily Churn:{" "}
            {prediction.growth_predictions.customer_metrics.daily_churn}
          </p>
          <p>
            Improvement Target:{" "}
            {prediction.growth_predictions.customer_metrics.improvement_target}
          </p>
        </div>

        <div className="bg-[#FCFCFC] mt-10 p-8 rounded-lg w-full max-w-6xl border border-[#008B4D21] transition-transform transform hover:scale-105 hover:shadow-lg">
          <h2 className="text-xl font-semibold mb-4 flex items-center">
            <AiOutlineAppstoreAdd
              style={{ color: "#008B4D", marginRight: "8px", fontSize: "28px" }}
              className="transition-transform transform hover:scale-125"
            />
            Opportunities
          </h2>
          {prediction.opportunities.map(
            (
              opportunity: {
                category:
                  | string
                  | number
                  | bigint
                  | boolean
                  | ReactElement<any, string | JSXElementConstructor<any>>
                  | Iterable<ReactNode>
                  | ReactPortal
                  | Promise<AwaitedReactNode>
                  | null
                  | undefined;
                initiatives: any[];
              },
              index: Key | null | undefined
            ) => (
              <div key={index} className="mb-6">
                <h3 className="text-lg font-medium">{opportunity.category}</h3>
                <ul className="list-disc pl-5">
                  {opportunity.initiatives.map((initiative, idx) => (
                    <li key={idx}>{initiative}</li>
                  ))}
                </ul>
              </div>
            )
          )}
        </div>

        <div className="bg-[#FCFCFC] mt-10 p-8 rounded-lg w-full max-w-6xl border border-[#008B4D21] transition-transform transform hover:scale-105 hover:shadow-lg">
          <h2 className="text-xl font-semibold mb-4 flex items-center">
            <AiOutlineSafety
              style={{ color: "#008B4D", marginRight: "8px", fontSize: "28px" }}
              className="transition-transform transform hover:scale-125"
            />
            Mitigation Strategies
          </h2>
          <ul className="list-disc pl-5">
            {prediction.mitigation_strategies.map(
              (
                strategy: {
                  strategy:
                    | string
                    | number
                    | bigint
                    | boolean
                    | ReactElement<any, string | JSXElementConstructor<any>>
                    | Iterable<ReactNode>
                    | ReactPortal
                    | Promise<AwaitedReactNode>
                    | null
                    | undefined;
                  description:
                    | string
                    | number
                    | bigint
                    | boolean
                    | ReactElement<any, string | JSXElementConstructor<any>>
                    | Iterable<ReactNode>
                    | ReactPortal
                    | Promise<AwaitedReactNode>
                    | null
                    | undefined;
                },
                index: Key | null | undefined
              ) => (
                <li key={index}>
                  <span className="font-medium">{strategy.strategy}:</span>{" "}
                  {strategy.description}
                </li>
              )
            )}
          </ul>
        </div>

        <div className="bg-[#FCFCFC] mt-10 p-8 rounded-lg w-full max-w-6xl border border-[#008B4D21] transition-transform transform hover:scale-105 hover:shadow-lg">
          <h2 className="text-xl font-semibold mb-4 flex items-center">
            <AiOutlineThunderbolt
              style={{ color: "#008B4D", marginRight: "8px", fontSize: "28px" }}
              className="transition-transform transform hover:scale-125"
            />
            Risk Analysis
          </h2>
          {prediction.risk_analysis.map(
            (
              risk: {
                risk:
                  | string
                  | number
                  | bigint
                  | boolean
                  | ReactElement<any, string | JSXElementConstructor<any>>
                  | Iterable<ReactNode>
                  | ReactPortal
                  | Promise<AwaitedReactNode>
                  | null
                  | undefined;
                impact:
                  | string
                  | number
                  | bigint
                  | boolean
                  | ReactElement<any, string | JSXElementConstructor<any>>
                  | Iterable<ReactNode>
                  | ReactPortal
                  | Promise<AwaitedReactNode>
                  | null
                  | undefined;
                likelihood:
                  | string
                  | number
                  | bigint
                  | boolean
                  | ReactElement<any, string | JSXElementConstructor<any>>
                  | Iterable<ReactNode>
                  | ReactPortal
                  | Promise<AwaitedReactNode>
                  | null
                  | undefined;
                recommendation:
                  | string
                  | number
                  | bigint
                  | boolean
                  | ReactElement<any, string | JSXElementConstructor<any>>
                  | Iterable<ReactNode>
                  | ReactPortal
                  | Promise<AwaitedReactNode>
                  | null
                  | undefined;
              },
              index: Key | null | undefined
            ) => (
              <div key={index} className="mb-4">
                <p className="font-medium">Risk: {risk.risk}</p>
                <p>Impact: {risk.impact}</p>
                <p>Likelihood: {risk.likelihood}</p>
                <p>Recommendation: {risk.recommendation}</p>
              </div>
            )
          )}
        </div>

        <KPIsSection validId={validId} />
      </div>
    </>
  );
};

export default ViewResultPageComponent;
