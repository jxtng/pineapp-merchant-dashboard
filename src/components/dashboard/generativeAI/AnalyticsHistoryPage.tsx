import { useState, useEffect } from "react";
import { FiMessageSquare, FiSearch } from "react-icons/fi"; // Importing icons
import { FaChevronDown } from "react-icons/fa"; // Dropdown arrow icon
import { useRouter } from "next/navigation"; // To navigate to the View Result page
import aiMessageIcon from "@/src/assets/dashboardIcons/aiMessageIcon.png";
import noResult from "@/src/assets/dashboardIcons/aiNoResult.svg";
import Image from "next/image";

// Type for the result
interface Result {
  id: number;
  title: string;
  description: string;
  date: string;
}

const AnalyticsHistoryPage = () => {
  const [activeTab, setActiveTab] = useState<string>("New");
  const [results, setResults] = useState<Result[]>([]);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [filter, setFilter] = useState<string>("All");
  const [isDropdownOpen, setIsDropdownOpen] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true); // Loading state
  const router = useRouter();

  // Simulating API data with dummy data for now
  const fetchResults = (): Result[] => {
    // Dummy data for now
    const newResults: Result[] = [
      {
        id: 1,
        title: "AI Prediction Result Generated",
        description:
          "New insights and forecasts are available based on your recent data analysis.",
        date: "07/04/24",
      },
    ];

    const allResults: Result[] = [
      {
        id: 1,
        title: "AI Prediction Result Generated",
        description:
          "New insights and forecasts are available based on your recent data analysis.",
        date: "07/04/24",
      },
      {
        id: 2,
        title: "AI Prediction Result Generated",
        description:
          "Additional data analysis and insights have been prepared for review.",
        date: "07/03/24",
      },
      {
        id: 3,
        title: "AI Prediction Result Generated",
        description:
          "Explore the latest updates from your AI data model results.",
        date: "07/02/24",
      },
    ];

    return activeTab === "New" ? newResults : allResults;
  };

  useEffect(() => {
    // Simulating a delay of fetching data from an API
    const timer = setTimeout(() => {
      setResults(fetchResults()); // Set data after the API call (dummy data for now)
      setIsLoading(false); // Data fetching is complete
    }, 1000); // Simulate 1-second delay

    return () => clearTimeout(timer); // Cleanup timeout if the component is unmounted
  }, [activeTab]);

  // Filter the results based on search and filter options
  const filteredResults = results.filter((result) => {
    const matchesSearch =
      result.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      result.description.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesFilter = (() => {
      if (filter === "All") return true;
      if (filter === "Today") return result.date === "07/04/24";
      if (filter === "Week")
        return ["07/04/24", "07/03/24", "07/02/24"].includes(result.date);
      if (filter === "Month") return true;
      return false;
    })();

    return matchesSearch && matchesFilter;
  });

  // Navigate to the view result page
  const handleViewResult = () => {
    router.push(`/merchant/generate-analytics/viewResultPage`); // No specific ID for now
  };

  return (
    <div className="flex flex-col items-center w-full min-h-screen bg-gray-100 p-6">
      <div className="bg-white p-8 w-full">
        <div className="flex justify-start mb-6">
          <button
            onClick={() => setActiveTab("New")}
            className={`py-2 px-6 rounded-l-md ${
              activeTab === "New"
                ? "text-[#008B4D] border-b border-[#008B4D] rounded-md pt-[14.09px] pb-[14.09px] pr-[22.14px] pl-[22.14px]"
                : "text-[#333333]"
            }  transition duration-300 hover:text-[#008B4D] `}
          >
            New
          </button>
          <button
            onClick={() => setActiveTab("All AI Predictions")}
            className={`py-2 px-6 rounded-r-md ${
              activeTab === "All AI Predictions"
                ? "text-[#008B4D] border-b border-[#008B4D] rounded-md pt-[14.09px] pb-[14.09px] pr-[22.14px] pl-[22.14px]"
                : "text-[#333333]"
            } transition duration-300 hover:text-[#008B4D] `}
          >
            All AI Predictions
          </button>
        </div>

        {/* Search and Filter */}
        <div className="flex items-center mb-6 space-x-4">
          <div className="flex flex-grow items-center h-[52px] border border-[#008B4D3D]  bg-[#FFFFF0] rounded-md px-4 py-2">
            <FiSearch className="text-gray-500 mr-2 " />
            <input
              type="text"
              placeholder="Search AI Predictions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-grow bg-transparent outline-none text-gray-700"
            />
          </div>

          <div className="relative flex flex-between">
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="flex items-center text-[#008B4D] border border-[#008B4D] h-[52px] w-[240px] rounded-md bg-white px-4 py-2 text-gray-700 hover:bg-gray-200 transition duration-300"
            >
              {filter} <FaChevronDown className="ml-2 text-gray-500" />
            </button>
            {isDropdownOpen && (
              <div className="absolute top-12 left-0 bg-white text-[#008B4D] border border-[#008B4D3D] rounded-md shadow-md w-40 z-10">
                <ul className=" py-2 text-[#008B4D]">
                  {["All", "Today", "Week", "Month"].map((option) => (
                    <li
                      key={option}
                      onClick={() => {
                        setFilter(option);
                        setIsDropdownOpen(false);
                      }}
                      className="px-4 py-2 hover:bg-gray-100 text-[#008B4D] cursor-pointer"
                    >
                      {option}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
        {/* Loading State */}
        {isLoading && (
          <div className="text-center text-gray-500">Loading results...</div>
        )}
        {/* Results Table */}
        <div className="overflow-x-auto">
          <div className="space-y-4">
            {!isLoading && filteredResults.length === 0 ? (
              <div className="text-center text-red-500">
                <Image src={noResult} alt="no result" />
                <h1 className="text-[#050404] text-[24.63px]">
                  No AI Prediction Results Found
                </h1>
                <p className="text-[#008B4D] text-[18.47px]">
                  It seems there are no AI prediction results available at the
                  moment.Start a new analysis to generate predictions.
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
                  {/* <div className="flex-shrink-0 text-mid-green text-2xl bg-[#F99C321A] pt-[13px] pb-[13px] pr-[27px] pl-[27px] rounded-[5px]">
                    <FiMessageSquare />
                  </div> */}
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
                      {result.title}
                    </span>
                    <span className="text-[#292C2D] text-[16px] font-light">
                      {result.description}
                    </span>
                  </div>
                  <div className="text-[#333333] text-[16px] mr-6">
                    {result.date}
                  </div>
                  <div>
                    <button
                      onClick={handleViewResult}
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
