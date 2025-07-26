import React, { useState, useEffect } from "react";
import Image from "next/image";
import aiBotPlaceholder from "@/assets/dashboardIcons/aiBotPlaceholder.png";

// Define the interface for the data structure expected from the JSON
interface AIResponse {
  aiBotSummary: {
    comment: string;
  };
}

const AIBotSummary: React.FC = () => {
  // State to hold the comment fetched from the JSON
  const [comment, setComment] = useState<string | null>(null);

  useEffect(() => {
    // Fetch data from the JSON file
    fetch("/data/viewGeneratedResult.json") // Adjust the path as necessary
      .then((response) => response.json())
      .then((data: AIResponse) => {
        // Set the comment from the fetched data
        if (data && data.aiBotSummary) {
          setComment(data.aiBotSummary.comment);
        }
      })
      .catch((error) => {
        console.error("Error fetching data:", error);
      });
  }, []);

  if (!comment) {
    return <div>Loading...</div>; // Render a loading state while the data is being fetched
  }

  return (
    <div className="flex flex-row w-full max-w-[1209px] h-[140px] gap-[43px] mx-auto p-6 bg-white">
      {/* AI Bot Image */}
      <div className="flex flex-col items-center">
        <Image
          src={aiBotPlaceholder} // This resolves to the file path
          alt="AI Bot"
          className="w-[127px] h-[104px] rounded-full mb-4"
        />
        <h2 className="text-[16px] font-medium md:text-sm font-poppins text-[#050404]">
          Allen: Ai
        </h2>
      </div>

      {/* Comment Section */}
      <div className="mt-6 pt-[10px] pb-[10px] pr-[48px] pl-[48px] border border-[#15512770]">
        <p className="text-[#050404] font-medium text-[20px] md:text-sm font-poppins">
          {comment}
        </p>
      </div>
    </div>
  );
};

export default AIBotSummary;
