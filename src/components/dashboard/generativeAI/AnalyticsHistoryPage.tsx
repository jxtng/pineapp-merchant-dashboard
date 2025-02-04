"use client";
import { useState } from "react";
import { FiSearch } from "react-icons/fi";
import { useRouter } from "next/navigation";
import Image from "next/image";
import useAiAnalyticsQueries from "@/src/hooks/dashboardQueries/aiAnalyticsQueries";
import aiMessageIcon from "@/src/assets/dashboardIcons/aiMessageIcon.png";
import noResult from "@/src/assets/dashboardIcons/aiNoResult.svg";
import dayjs from "dayjs";

interface Result {
  id: string;
  createdAt: Date;
}

let storedId: string | null = null;

export const setSelectedId = (id: string) => {
  storedId = id;
};

export const getSelectedId = () => storedId;

const AnalyticsHistoryPage = () => {
  const [activeTab, setActiveTab] = useState<string>("New");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [filterBy, setFilterBy] = useState<string>("All"); 
  const router = useRouter();

  const { getAllAiAnalytics } = useAiAnalyticsQueries();
  const isResultsLoading = getAllAiAnalytics.isLoading;
  const results = getAllAiAnalytics.data?.analyses || [];
  const today = new Date();

  const formattedResults = results.map((analysis: any) => ({
    id: analysis._id,
    createdAt: new Date(analysis.createdAt),
  }));

  const filteredResults = Array.isArray(formattedResults)
    ? formattedResults.filter((result: Result) => {
        const matchesSearch = result.id.includes(searchQuery);

        const matchesTabFilter =
          activeTab === "New"
            ? result.createdAt.toLocaleDateString("en-US") ===
              today.toLocaleDateString("en-US")
            : true;

        const matchesFilterBy = (() => {
          if (filterBy === "Today") {
            return (
              result.createdAt.toLocaleDateString("en-US") ===
              today.toLocaleDateString("en-US")
            );
          } else if (filterBy === "Week") {
            const oneWeekAgo = new Date();
            oneWeekAgo.setDate(today.getDate() - 7);
            return result.createdAt >= oneWeekAgo;
          } else if (filterBy === "Month") {
            const oneMonthAgo = new Date();
            oneMonthAgo.setMonth(today.getMonth() - 1);
            return result.createdAt >= oneMonthAgo;
          } else {
            return true; // "All"
          }
        })();

        return matchesSearch && matchesTabFilter && matchesFilterBy;
      })
    : [];

  const handleViewResult = (id: string) => {
    setSelectedId(id);
    router.push(`/merchant/generate-analytics/viewResultPage`);
  };

  return (
    <div className="flex flex-col items-center w-full min-h-screen bg-gray-100 p-6">
      <div className="bg-white p-8 w-full">
        <div className="flex justify-start mb-6">
          <button
            onClick={() => setActiveTab("New")}
            className={`py-2 px-6 rounded-l-md ${
              activeTab === "New"
                ? "text-[#008B4D] border-b border-[#008B4D] rounded-md"
                : "text-[#333333]"
            }`}
          >
            New
          </button>
          <button
            onClick={() => setActiveTab("All AI Predictions")}
            className={`py-2 px-6 rounded-r-md ${
              activeTab === "All AI Predictions"
                ? "text-[#008B4D] border-b border-[#008B4D] rounded-md"
                : "text-[#333333]"
            }`}
          >
            All AI Predictions
          </button>
        </div>
        <div className="flex items-center mb-6 space-x-4">
          <div className="flex flex-grow items-center h-[52px] border border-[#008B4D3D] bg-[#FFFFF0] rounded-md px-4 py-2">
            <FiSearch className="text-gray-500 mr-2" />
            <input
              type="text"
              placeholder="Search by ID..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-grow bg-transparent outline-none text-gray-700"
            />
          </div>
          {activeTab !== "New" && (
            <div className="relative flex flex-between">
              <select
                title="Filter Results"
                value={filterBy}
                onChange={(e) => setFilterBy(e.target.value)}
                className="flex items-center text-[#008B4D] border border-[#008B4D] h-[52px] w-[240px] rounded-md bg-white px-4 py-2 text-gray-700 hover:bg-gray-200 transition duration-300"
              >
                <option value="All">All</option>
                <option value="Today">Today</option>
                <option value="Week">Last 7 Days</option>
                <option value="Month">Last 30 Days</option>
              </select>
            </div>
          )}
        </div>

        {isResultsLoading && (
          <div className="text-center text-gray-500">Loading results...</div>
        )}

        <div className="overflow-x-auto">
          <div className="space-y-4">
            {!isResultsLoading && filteredResults?.length === 0 ? (
              <div className="flex flex-col justify-center items-center text-center text-red-500">
                <div className="grid place-items-center w-full">
                  <Image src={noResult} alt="no result" width={200} height={200} />
                </div>
                <h1 className="text-[#050404] text-[24.63px]">
                  No AI Prediction Results Found
                </h1>
                <p className="text-[#008B4D] text-[18.47px]">
                  It seems there are no AI prediction results available at the
                  moment. Start a new analysis to generate predictions or check All AI Predictions
                </p>
              </div>
            ) : (
              filteredResults.map((result: Result, index: number) => (
                <div
                  key={result.id}
                  className={`flex items-center p-4 h-[91px] border-b border-[#5E5E5E] ${
                    index % 2 === 0 ? "bg-white" : "bg-gray-100"
                  } hover:bg-gray-200 transition-colors`}
                >
                  <div className="flex-shrink-0 text-mid-green text-2xl bg-[#F99C321A] pt-[13px] pb-[13px] pr-[27px] pl-[27px] rounded-[5px]">
                    <Image
                      src={aiMessageIcon}
                      alt="AI Message Icon"
                      width={24}
                      height={24}
                    />
                  </div>
                  <div className="flex flex-col ml-4 flex-grow">
                    <span className="font-semibold text-[#292C2D] text-[16px] sm:text-sm">
                      {result.id}
                    </span>
                    <span className="text-[#292C2D] text-[16px] font-light">
                      Created At:{" "}
                      {dayjs(result.createdAt).format("DD MMM YYYY")}
                    </span>
                  </div>
                  <div>
                    <button
                      onClick={() => handleViewResult(result.id)}
                      className="border border-[#008B4D] text-[#008B4D] h-[52.18px] pr-[22.14px] pl-[22.14px] font-semibold py-2 px-6 rounded-md hover:bg-mid-green hover:text-white transition duration-300"
                    >
                      View Result
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsHistoryPage;
