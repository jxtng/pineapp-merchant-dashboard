
"use client";

import { ChangeEvent, useState } from "react";
import Modal from "./analyticsLoadingModal";
import GenerationCompletedModal from "./generationCompletedModal";
import analysisLoadingIcon from '@/src/assets/dashboardIcons/analyticsIconLoading.svg';
import successCheckImage from '@/src/assets/dashboardIcons/successCheckImage.svg';
import uploadIcon from "@/src/assets/dashboardIcons/uploadIcon.png";
import Image from 'next/image'

export default function GenerateAnalytics() {
  const [uploadedFiles, setUploadedFiles] = useState<{
    profitLoss: string | null;
    balanceSheet: string | null;
  }>({
    profitLoss: null,
    balanceSheet: null,
  });

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isGenerationCompletedModalOpen, setIsGenerationCompletedModalOpen] = useState(false); //State for the generation completed modal

  const handleFileUpload = (
    event: ChangeEvent<HTMLInputElement>,
    type: "profitLoss" | "balanceSheet"
  ) => {
    const file = event.target.files?.[0];
    setUploadedFiles((prev) => ({ ...prev, [type]: file?.name || null }));
  };

  const handleGenerateAnalytics = () => {
    setIsModalOpen(true);

    // Simulate loading state for analytics
    setTimeout(() => {
      setIsModalOpen(false); // Close the loading modal
      setIsGenerationCompletedModalOpen(true); // Open the Generation Completed modal
    }, 5000); // Simulated delay
  };

  return (
    <div className="min-h-screen text-[#333333] bg-gray-100 py-8 px-4">
      <div className="w-full mx-auto bg-white p-6">
        <h1 className="text-2xl text-center font-semibold text-[#333333] mb-6 font-manrope">
          Input Business Data for AI Analytics
        </h1>
        <p className="text-center lg:text-[20px] sm:text-md italic text-[#008B4D] mb-4">
          Provide the following data points for accurate predictions and solutions tailored to your business
        </p>

        {/* Financial Data Section */}
        <section className="mb-6">
          <h2 className="lg:text-[20px] sm:text-md font-semibold text-[#008B4D] mb-4 font-poppins">
            1. Financial Data Section:
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
          <div className="relative">
            <label className="block text-sm font-medium text-gray-600 mb-2">
               Upload your P&L statement
            </label>
          <div className="relative w-full h-[65px] flex justify-between items-center gap-0 border-[0.5px] border-[#00000080] rounded-md opacity-100 text-[#333333]" style={{ opacity: 0.32 }}>
          <input
            type="file"
            accept=".pdf,.csv,.xlsx"
            className="absolute top-0 left-0 w-full h-full opacity-0 z-10 cursor-pointer"
            onChange={(e) => handleFileUpload(e, "profitLoss")}
          />
          <div className="pl-4 text-[#333333] lg:text-[14px] sm:text-[12px] font-medium text-sm italic" style={{ opacity: 0.32 }}>
             Upload your Profit & Loss statement 
           </div>
           <div className="flex items-center justify-center w-[65px] h-full bg-green-100 rounded-tl-[10px]">
           {/* Upload icon */}
            <Image src={uploadIcon} alt="upload" width={15} height={15} />
            </div>
          </div>
          {uploadedFiles.profitLoss && (
           <p className="text-sm text-green-600 mt-2">
             Uploaded: {uploadedFiles.profitLoss}
              </p>
             )}
            </div>

            <div className="relative">
              <label className="block text-sm font-medium text-gray-600 mb-2">
                Upload your balance sheet (PDF, Excel, or CSV):
              </label>
              <div className="relative w-full h-[65px] flex justify-between items-center gap-0 border-[0.5px] border-[#00000080] rounded-md opacity-100 text-[#333333]" style={{ opacity: 0.32 }}>
                <input
                  type="file"
                  accept=".pdf,.csv,.xlsx"
                   className="absolute top-0 left-0 w-full h-full opacity-0 z-10 cursor-pointer"
                   onChange={(e) => handleFileUpload(e, "balanceSheet")}
                />
                <div className="pl-4 text-[#333333] lg:text-[14px] sm:text-[12px] font-medium text-sm italic" style={{ opacity: 0.32 }}>
                  Upload your balance sheet
                </div>
                <div className="flex items-center justify-center w-[65px] h-full bg-green-100 rounded-tl-[10px]">
                 {/* Upload icon */}
                <Image src={uploadIcon} alt="upload" width={15} height={15} />
             </div>
              </div>
              {uploadedFiles.balanceSheet && (
                <p className="text-sm text-green-600 mt-2">
                  Uploaded: {uploadedFiles.balanceSheet}
                </p>
              )}
            </div>
          </div>
        </section>

        {/* Revenue Details */}
        <section className="mb-6">
          <h2 className="lg:text-[20px] sm:text-md  font-semibold text-[#008B4D] mb-4 font-poppins">
            2. Revenue Details:
          </h2>
          <div className="grid md:grid-cols-2 gap-4 mb-2">
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-2">
                Monthly Revenue Turnover:
              </label>
              <select className=" w-full h-[65px] border border-[#00000080] border-[0.5px] rounded-md text-sm px-3 py-2 text-[#333333]" style={{ opacity: 0.32 }}>
                <option value="" className="italic font-medium text-[#333333] lg:text-[14px] sm:text-[12px]" style={{ opacity: 0.32 }}>Select Month</option>
                <option value="january">January</option>
                <option value="february">February</option>
                <option value="march">March</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-600 mb-2">
                Revenue Generated:
              </label>
              <input
                type="number"
                placeholder="e.g., #60,000,000"
                className="block w-full h-[65px] border border-[#00000080] rounded-md lg:text-[14px] sm:text-[12px] italic px-3 py-2 text-[#333333]" style={{ opacity: 0.32 }}
              />
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-4 mb-2">
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-2">
                Customer Turnover Rate:
              </label>
              <select className="block w-full h-[65px] border border-[#00000080] rounded-md lg:text-[14px] sm:text-[12px] px-3 py-2 text-[#333333]" style={{ opacity: 0.32 }} >
                <option value="italic font-medium text-[#333333] text-sm" style={{ opacity: 0.32 }}>Select Customer Turnover</option>
                <option value="january">High</option>
                <option value="february">Medium</option>
                <option value="march">Low</option>
              </select>
            </div>
            <div>
              <button
                className="mt-4 text-[16px] pt-[8px] pb-[8px] pr-[16px] pl-[16px]  font-semibold border-b border-[#008B4D] rounded-md"
                onClick={() => alert("Add Another Month!")}
              >
                <span className="text-[25px] text-[#333333] pr-4" style={{ opacity: 0.32 }}>+</span> <span className="text-[#008B4D]">Add Another Month</span>
              </button>
            </div>
          </div>
        </section>

        {/* Business Performance Metrics */}
        <section className="mb-6">
          <h2 className="lg:text-[20px] sm:text-md  font-semibold text-[#008B4D] mb-4 font-poppins">
            3. Business Performance Metrics:
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-2">
                Growth Rate Over the Last 3 Years (%):
              </label>
              <input
                type="number"
                placeholder="e.g., 15"
                className="block w-full h-[65px] italic border border-[#00000080] rounded-md lg:text-[14px] md:text-[14px] sm:text-[12px] px-3 py-2 text-[#333333]" style={{ opacity: 0.32 }}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-2">
                Average Monthly Expenses ($):
              </label>
              <input
                type="number"
                placeholder="e.g., 10000"
                className="block w-full h-[65px] italic border border-[#00000080] rounded-md lg:text-[14px] md:text-[14px] sm:text-[12px] px-3 py-2 text-[#333333]" style={{ opacity: 0.32 }}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-2">
                Customer Acquisition Cost (CAC):
              </label>
              <input
                type="number"
                placeholder="e.g., 25"
                className="block w-full h-[65px] italic border border-[#00000080] rounded-md lg:text-[14px] md:text-[14px] sm:text-[12px] px-3 py-2 text-[#333333]" style={{ opacity: 0.32 }}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-2">
                Lifetime Value of a Customer (LTV):
              </label>
              <input
                type="number"
                placeholder="e.g., 35000"
                className="block w-full h-[65px] border border-[#00000080] rounded-md lg:text-[14px] md:text-[14px] sm:text-[12px] px-3 py-2 text-[#333333]" style={{ opacity: 0.32 }}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-2">
                Market Size or Potential:
              </label>
              <input
                type="number"
                placeholder="e.g., 500000 customers"
                className="block w-full h-[65px]  border border-[#00000080] rounded-md lg:text-[14px] md:text-[14px] sm:text-[12px] px-3 py-2 text-[#333333]" style={{ opacity: 0.32 }}
              />
            </div>
          </div>
        </section>

        {/* Potential Risks */}
        <section className="mb-6">
          <h2 className="lg:text-[20px] sm:text-md  font-semibold text-[#008B4D] mb-4 font-poppins">
            4. Potential Risks:
          </h2>
          <label className="block text-sm font-medium text-gray-600 mb-2">
            Select common business risks:
          </label>
          <div className="grid md:grid-cols-2 gap-4 mb-2">
            <div>
          <select className="block w-full h-[65px] border border-[#00000080] rounded-md text-sm px-3 py-2 text-[#333333]" style={{ opacity: 0.32 }}>
            <option value="">Select common business risks</option>
            <option value="competition">Describe any other risks specific to your business operations</option>
            <option value="market">Economic downturns (Market & Economic Risks)</option>
            <option value="compliance">Operational inefficiencies (Operational Risks)</option>
            <option value="market">Declining customer demand (Customer & Market-Related Risks)</option>
            <option value="compliance">Cash flow issues (Financial Risks)</option>
            <option value="compliance">Intense market competition (Competitive Risks)</option>
            <option value="market">Natural disasters (e.g., floods, fires) (Environmental Risks)</option>
          </select>
          </div>
          <div>
            <button
                className=" text-[16px] pt-[8px] pb-[8px] pr-[16px] pl-[16px]  font-semibold border-b-[1.5px] border-[#008B4D] rounded-md"
                onClick={() => alert("Add Another Potential Risk!")}
              >
                <span className="text-[25px] text-[#333333] pr-4" style={{ opacity: 0.32 }}>+</span> <span className="text-[#008B4D]">Add Another Potential Risk</span>
            </button>
          </div>

        </div>
        </section>

        {/* Mitigants */}
        <section className="mb-6">
          <h2 className="lg:text-[20px] sm:text-md  font-semibold text-[#008B4D] mb-4 font-poppins">
            5. Mitigants:
          </h2>
          <label className="block text-sm font-medium text-gray-600 mb-2">
             Select predefined solutions:
          </label>
          <div className="grid md:grid-cols-2 gap-4 mb-2">
          <div>
          <select className="block w-full h-[65px] border border-[#00000080] rounded-md text-sm px-3 py-2 text-[#333333]" style={{ opacity: 0.32 }}>
            <option value="">Select predefined solutions</option>
            <option value="diversification">Describe any other solutions or strategies specific to your business</option>
            <option value="automation">Increased marketing and promotions (Customer Growth)</option>
            <option value="training">Operational cost-cutting measures (Cost Management)</option>
            <option value="diversification">Diversifying revenue streams (Revenue Growth)</option>
            <option value="automation">Investing in employee training and development (Workforce Efficiency)</option>
            <option value="training">Securing long-term supplier contracts (Supply Chain Stability)</option>
            <option value="diversification">Implementing advanced technology solutions (Tech Integration)</option>
            <option value="automation">Establishing a contingency fund or insurance plan (Risk Preparedness)</option>
            <option value="training">Enhancing customer loyalty programs (Customer Retention)</option>
          </select>
          </div>
          <div>
          <button
                className=" text-[16px] pt-[8px] pb-[8px] pr-[16px] pl-[16px]  font-semibold border-b border-[#008B4D] rounded-md"
                onClick={() => alert("Add Another Mitigant")}
              >
                <span className="text-[25px] text-[#333333] pr-4" style={{ opacity: 0.32 }}>+</span> <span className="text-[#008B4D]">Add Another Potential Risk</span>
            </button>
          </div>
          </div>
        </section>

        {/* Generate Analytics */}
        <div className="flex justify-center mt-[100px]">
          <button
            className="w-full h-[60px] bg-[#716D6D] pt-[20px] pb-[20px] pr-[50px] pl-[50px] text-white text-lg md:text-md py-2 px-12 rounded-md transition duration-300"
            onClick={handleGenerateAnalytics}
          >
            Generate Analytics
          </button>
        </div>
      </div>

      {/* Modal Integration */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        iconPath={analysisLoadingIcon}
      />

      {/* Generation Completed Modal */}
      <GenerationCompletedModal
        isOpen={isGenerationCompletedModalOpen}
        onClose={() => setIsGenerationCompletedModalOpen(false)} // Close the modal
        completionImagePath={successCheckImage}
      />
    </div>
  );
}
