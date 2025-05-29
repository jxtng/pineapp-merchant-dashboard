"use client";
import { useState } from "react";
import { FiSearch } from "react-icons/fi";
import { useRouter } from "next/navigation";
import Image from "next/image";
import useAiAnalyticsQueries from "@/src/hooks/dashboardQueries/aiAnalyticsQueries";
import aiMessageIcon from "@/src/assets/dashboardIcons/aiMessageIcon.png";
import noResult from "@/src/assets/dashboardIcons/aiNoResult.svg";
import dayjs from "dayjs";
import Empty from "@/src/components/Empty";
import { formatData, formatIsoDate } from "@/src/utils/function";
import DateFilterDropdown from "@/src/components/select/DateFilterDropdown";
import { IoArrowBack } from "react-icons/io5";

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
  const [activeTab, setActiveTab] = useState<string>("All AI Predictions");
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
    router.push(`/dashboard/generate-analytics/${id}`);
  };
  return (
    <div className="flex flex-col items-center w-full">
      <div className="bg-white p-8 w-full max-w-7xl mx-auto rounded-lg shadow-sm">
        <div className="flex items-center mb-6">
          <button
            type="button"
            onClick={() => router.push("/dashboard/generate-analytics")}
            className="flex items-center text-primary hover:text-green-700 transition-colors mr-4"
          >
            <IoArrowBack className="mr-1" size={20} />
            <span className="font-medium">Back</span>
          </button>
        </div>
        <h1 className="text-2xl font-semibold text-neutral-800 mb-6 font-manrope">
          AI Analytics Predictions
        </h1>
        <div className="flex justify-start mb-6 border-b">
          <button
            type="button"
            onClick={() => setActiveTab("All AI Predictions")}
            className={`py-3 px-8 ${
              activeTab === "All AI Predictions"
                ? "text-primary border-b-2 border-primary font-medium"
                : "text-neutral-600 hover:text-neutral-800"
            }`}
          >
            All AI Predictions
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("New")}
            className={`py-3 px-8 ${
              activeTab === "New"
                ? "text-primary border-b-2 border-primary font-medium"
                : "text-neutral-600 hover:text-neutral-800"
            }`}
          >
            New Today
          </button>
        </div>
        <div className="flex flex-col md:flex-row items-center gap-4 mb-6">
          <div className="flex flex-grow items-center h-[52px] border border-[#008B4D3D] bg-green-50/50 rounded-[10px] px-4 py-2 w-full">
            <FiSearch className="text-gray-500 mr-2 text-lg" />
            <input
              type="text"
              placeholder="Search by ID..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-grow bg-transparent outline-none text-gray-700"
            />
          </div>
          {activeTab !== "New" && (
            <DateFilterDropdown
              value={filterBy}
              onSelect={setFilterBy}
              placeholder="Filter by date"
              className="flex-shrink-0 w-full md:w-auto"
            />
          )}
        </div>
        {isResultsLoading && (
          <div className="text-center text-gray-500">Loading results...</div>
        )}{" "}
        <div className="overflow-x-auto">
          <div>
            {!isResultsLoading && filteredResults?.length === 0 ? (
              activeTab === "New" ? (
                <div className="bg-white p-8 rounded-lg shadow-sm text-center my-8">
                  <Empty
                    title="No Recent AI Predictions"
                    description="No AI predictions from today. Check All AI Predictions to view your history."
                  />
                </div>
              ) : (
                <div className="bg-white p-8 rounded-lg shadow-sm text-center my-8">
                  <Empty
                    title="No AI Prediction Results Found"
                    description="It seems there are no AI prediction results available at the moment. Start a new analysis to generate predictions."
                  />
                </div>
              )
            ) : (
              filteredResults.map((result: Result, index: number) => (
                <div
                  key={result.id}
                  className={`flex flex-col sm:flex-row items-center p-4 sm:h-[91px] border border-gray-200 rounded-lg mb-4 ${
                    index % 2 === 0 ? "bg-white" : "bg-gray-50"
                  } hover:bg-gray-100 transition-colors shadow-sm`}
                >
                  <div className="flex-shrink-0 text-primary text-2xl bg-[#F99C321A] p-3 rounded-full mb-3 sm:mb-0">
                    <Image
                      src={aiMessageIcon}
                      alt="AI Message Icon"
                      width={28}
                      height={28}
                    />
                  </div>
                  <div className="flex flex-col sm:ml-4 flex-grow text-center sm:text-left mb-3 sm:mb-0">
                    <span className="font-semibold text-neutral-800 text-[16px]">
                      {result.id}
                    </span>
                    <span className="text-neutral-600 text-sm">
                      Created: {formatIsoDate(result.createdAt.toISOString())}
                    </span>
                  </div>
                  <div>
                    <button
                      onClick={() => handleViewResult(result.id)}
                      className="border border-primary text-primary h-[52px] px-6 font-medium py-2 rounded-[10px] hover:bg-primary hover:text-white transition duration-300 w-full sm:w-auto"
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
