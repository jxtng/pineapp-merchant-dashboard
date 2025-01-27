"use client";

import { ChangeEvent, useState } from "react";
import Modal from "./analyticsLoadingModal";
import GenerationCompletedModal from "./generationCompletedModal";
import analysisLoadingIcon from "@/src/assets/dashboardIcons/analyticsIconLoading.svg";
import successCheckImage from "@/src/assets/dashboardIcons/successCheckImage.svg";
import uploadIcon from "@/src/assets/dashboardIcons/uploadIcon.png";
import Image from "next/image";
import useAiAnalyticsQueries from "@/src/hooks/dashboardQueries/aiAnalyticsQueries";
import { PrimaryButton } from "../../button/button";

export default function GenerateAnalytics() {
  const [uploadedFiles, setUploadedFiles] = useState<{
    profitLoss: string | null;
    balanceSheet: string | null;
  }>({
    profitLoss: null,
    balanceSheet: null,
  });

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isGenerationCompletedModalOpen, setIsGenerationCompletedModalOpen] =
    useState(false);
  const [monthlyRevenue, setMonthlyRevenue] = useState([
    { month: 1, revenue: 0, customer_turnover_rate: 0 },
  ]);
  const [growthRate, setGrowthRate] = useState({ value: 0, duration: 0 });
  const [monthlyExpenses, setMonthlyExpenses] = useState({
    value: 0,
    duration: 0,
  });
  const [customerAcquisitionCost, setCustomerAcquisitionCost] = useState({
    value: 0,
    duration: 0,
  });
  const [customerLifetimeValue, setCustomerLifetimeValue] = useState({
    value: 0,
    duration: 0,
  });
  const [marketSize, setMarketSize] = useState(0);
  const [potentialRisks, setPotentialRisks] = useState([""]);
  const [potentialMitigants, setPotentialMitigants] = useState([""]);

  const { updateAnalytics } = useAiAnalyticsQueries(); // Destructure updateAnalytics from the hook

  // Handle file uploads
  const handleFileUpload = (
    event: ChangeEvent<HTMLInputElement>,
    type: "profitLoss" | "balanceSheet"
  ) => {
    const file = event.target.files?.[0];
    setUploadedFiles((prev) => ({ ...prev, [type]: file?.name || null }));
  };

  // Handle form submission
  const handleGenerateAnalytics = async () => {
    setIsModalOpen(true);

    // Gather form data
    const requestData = {
      pl_statement: uploadedFiles.profitLoss || "", // If file is uploaded, send the file name/path or URL
      balance_sheet: uploadedFiles.balanceSheet || "",
      monthly_revenue: monthlyRevenue,
      growth_rate: growthRate,
      monthly_expenses: monthlyExpenses,
      customer_acquisition_cost: customerAcquisitionCost,
      customer_lifetime_value: customerLifetimeValue,
      market_size: marketSize,
      potential_risks: potentialRisks,
      potential_mitigants: potentialMitigants,
    };

    try {
      // Send POST request to the backend
      await updateAnalytics.mutateAsync(requestData); // Assuming this triggers the API call
      setIsModalOpen(false);
      setIsGenerationCompletedModalOpen(true); // Show success modal after completion
    } catch (error) {
      console.error("Error generating analytics:", error);
      setIsModalOpen(false); // Close loading modal
    }
  };

  return (
    <div className="min-h-screen text-[#333333] bg-gray-100 py-8 px-4">
      <div className="w-full mx-auto bg-white p-6">
        <h1 className="text-2xl text-center font-semibold text-[#333333] mb-6 font-manrope">
          Input Business Data for AI Analytics
        </h1>
        <p className="text-center lg:text-[20px] sm:text-md italic text-[#008B4D] mb-4">
          Provide the following data points for accurate predictions and
          solutions tailored to your business
        </p>

        {/* Financial Data Section */}
        <section className="mb-6">
          <h2 className="lg:text-[20px] sm:text-md font-semibold text-[#008B4D] mb-4 font-poppins">
            1. Financial Data Section:
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            {/* P&L File Upload */}
            <div className="relative">
              <label
                htmlFor="plStatement"
                className="block text-sm font-medium text-gray-600 mb-2"
              >
                Upload your P&L statement (Optional)
              </label>
              <div className="relative w-full h-[65px] flex justify-between items-center gap-0 border-[0.5px] border-[#00000080] rounded-md opacity-30">
                <input
                  id="plStatement"
                  type="file"
                  accept=".pdf,.csv,.xlsx"
                  className="absolute top-0 left-0 w-full h-full opacity-0 z-10 cursor-pointer"
                  onChange={(e) => handleFileUpload(e, "profitLoss")}
                  aria-label="Upload Profit & Loss statement"
                />
                <div className="pl-4 text-[#333333] lg:text-[14px] sm:text-[12px] font-medium text-sm italic">
                  Upload your Profit & Loss statement
                </div>
                <div className="flex items-center justify-center w-[65px] h-full bg-green-100 rounded-tl-[10px]">
                  <Image
                    src={uploadIcon}
                    alt="upload icon"
                    width={15}
                    height={15}
                  />
                </div>
              </div>
              {uploadedFiles.profitLoss && (
                <p className="text-sm text-green-600 mt-2">
                  Uploaded: {uploadedFiles.profitLoss}
                </p>
              )}
            </div>

            {/* Balance Sheet Upload */}
            <div className="relative">
              <label
                htmlFor="balanceSheet"
                className="block text-sm font-medium text-gray-600 mb-2"
              >
                Upload your balance sheet (Optional)
              </label>
              <div className="relative w-full h-[65px] flex justify-between items-center gap-0 border-[0.5px] border-[#00000080] rounded-md opacity-30">
                <input
                  id="balanceSheet"
                  type="file"
                  accept=".pdf,.csv,.xlsx"
                  className="absolute top-0 left-0 w-full h-full opacity-0 z-10 cursor-pointer"
                  onChange={(e) => handleFileUpload(e, "balanceSheet")}
                  aria-label="Upload balance sheet"
                />
                <div className="pl-4 text-[#333333] lg:text-[14px] sm:text-[12px] font-medium text-sm italic">
                  Upload your balance sheet
                </div>
                <div className="flex items-center justify-center w-[65px] h-full bg-green-100 rounded-tl-[10px]">
                  <Image
                    src={uploadIcon}
                    alt="upload icon"
                    width={15}
                    height={15}
                  />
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
          <h2 className="lg:text-[20px] sm:text-md font-semibold text-[#008B4D] mb-4 font-poppins">
            2. Revenue Details:
          </h2>
          <div className="grid md:grid-cols-2 gap-4 mb-2">
            <div>
              <label
                htmlFor="monthlyRevenue"
                className="block text-sm font-medium text-gray-600 mb-2"
              >
                Monthly Revenue Turnover
              </label>
              <input
                id="monthlyRevenue"
                type="number"
                placeholder="e.g., #60,000,000"
                className="block w-full h-[65px] border border-[#00000080] rounded-md lg:text-[14px] sm:text-[12px] italic px-3 py-2 text-[#333333] opacity-30"
                onChange={(e) => {
                  setMonthlyRevenue((prev) =>
                    prev.map((item) =>
                      item.month === 1
                        ? { ...item, revenue: parseFloat(e.target.value) }
                        : item
                    )
                  );
                }}
                aria-label="Monthly Revenue Turnover"
              />
            </div>
            <div>
              <label
                htmlFor="turnoverRate"
                className="block text-sm font-medium text-gray-600 mb-2"
              >
                Customer Turnover Rate
              </label>
              <input
                id="turnoverRate"
                type="number"
                placeholder="e.g., 10%"
                className="block w-full h-[65px] border border-[#00000080] rounded-md lg:text-[14px] sm:text-[12px] italic px-3 py-2 text-[#333333] opacity-30"
                onChange={(e) => {
                  setMonthlyRevenue((prev) =>
                    prev.map((item) =>
                      item.month === 1
                        ? {
                            ...item,
                            customer_turnover_rate: parseFloat(e.target.value),
                          }
                        : item
                    )
                  );
                }}
                aria-label="Customer Turnover Rate"
              />
            </div>
          </div>
        </section>

        {/* Growth Rate */}
        <section className="mb-6">
          <h2 className="lg:text-[20px] sm:text-md font-semibold text-[#008B4D] mb-4 font-poppins">
            3. Growth Rate:
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="growthRateValue"
                className="block text-sm font-medium text-gray-600 mb-2"
              >
                Growth Rate Value
              </label>
              <input
                id="growthRateValue"
                type="number"
                placeholder="e.g., 5%"
                className="block w-full h-[65px] border border-[#00000080] rounded-md lg:text-[14px] sm:text-[12px] italic px-3 py-2 text-[#333333] opacity-30"
                onChange={(e) =>
                  setGrowthRate({
                    ...growthRate,
                    value: parseFloat(e.target.value),
                  })
                }
                aria-label="Growth Rate Value"
              />
            </div>
            <div>
              <label
                htmlFor="growthRateDuration"
                className="block text-sm font-medium text-gray-600 mb-2"
              >
                Growth Rate Duration (Months)
              </label>
              <input
                id="growthRateDuration"
                type="number"
                placeholder="e.g., 12 months"
                className="block w-full h-[65px] border border-[#00000080] rounded-md lg:text-[14px] sm:text-[12px] italic px-3 py-2 text-[#333333] opacity-30"
                onChange={(e) =>
                  setGrowthRate({
                    ...growthRate,
                    duration: parseInt(e.target.value),
                  })
                }
                aria-label="Growth Rate Duration"
              />
            </div>
          </div>
        </section>

        {/* Monthly Expenses */}
        <section className="mb-6">
          <h2 className="lg:text-[20px] sm:text-md font-semibold text-[#008B4D] mb-4 font-poppins">
            4. Monthly Expenses:
          </h2>
          <div>
            <label
              htmlFor="monthlyExpensesValue"
              className="block text-sm font-medium text-gray-600 mb-2"
            >
              Monthly Expenses Value
            </label>
            <input
              id="monthlyExpensesValue"
              type="number"
              placeholder="e.g., #25,000,000"
              className="block w-full h-[65px] border border-[#00000080] rounded-md lg:text-[14px] sm:text-[12px] italic px-3 py-2 text-[#333333] opacity-30"
              onChange={(e) =>
                setMonthlyExpenses({
                  ...monthlyExpenses,
                  value: parseFloat(e.target.value),
                })
              }
              aria-label="Monthly Expenses Value"
            />
          </div>
        </section>

        {/* Customer Acquisition Cost */}
        <section className="mb-6">
          <h2 className="lg:text-[20px] sm:text-md font-semibold text-[#008B4D] mb-4 font-poppins">
            5. Customer Acquisition Cost:
          </h2>
          <div>
            <label
              htmlFor="customerAcquisitionCost"
              className="block text-sm font-medium text-gray-600 mb-2"
            >
              Customer Acquisition Cost
            </label>
            <input
              id="customerAcquisitionCost"
              type="number"
              placeholder="e.g., #500,000"
              className="block w-full h-[65px] border border-[#00000080] rounded-md lg:text-[14px] sm:text-[12px] italic px-3 py-2 text-[#333333] opacity-30"
              onChange={(e) =>
                setCustomerAcquisitionCost({
                  ...customerAcquisitionCost,
                  value: parseFloat(e.target.value),
                })
              }
              aria-label="Customer Acquisition Cost"
            />
          </div>
        </section>

        {/* Customer Lifetime Value */}
        <section className="mb-6">
          <h2 className="lg:text-[20px] sm:text-md font-semibold text-[#008B4D] mb-4 font-poppins">
            6. Customer Lifetime Value:
          </h2>
          <div>
            <label
              htmlFor="customerLifetimeValue"
              className="block text-sm font-medium text-gray-600 mb-2"
            >
              Customer Lifetime Value
            </label>
            <input
              id="customerLifetimeValue"
              type="number"
              placeholder="e.g., #2,000,000"
              className="block w-full h-[65px] border border-[#00000080] rounded-md lg:text-[14px] sm:text-[12px] italic px-3 py-2 text-[#333333] opacity-30"
              onChange={(e) =>
                setCustomerLifetimeValue({
                  ...customerLifetimeValue,
                  value: parseFloat(e.target.value),
                })
              }
              aria-label="Customer Lifetime Value"
            />
          </div>
        </section>

        {/* Market Size */}
        <section className="mb-6">
          <h2 className="lg:text-[20px] sm:text-md font-semibold text-[#008B4D] mb-4 font-poppins">
            7. Market Size:
          </h2>
          <div>
            <label
              htmlFor="marketSize"
              className="block text-sm font-medium text-gray-600 mb-2"
            >
              Market Size
            </label>
            <input
              id="marketSize"
              type="number"
              placeholder="e.g., 100 million USD"
              className="block w-full h-[65px] border border-[#00000080] rounded-md lg:text-[14px] sm:text-[12px] italic px-3 py-2 text-[#333333] opacity-30"
              onChange={(e) => setMarketSize(parseInt(e.target.value))}
              aria-label="Market Size"
            />
          </div>
        </section>

        {/* Potential Risks */}
        <section className="mb-6">
          <h2 className="lg:text-[20px] sm:text-md font-semibold text-[#008B4D] mb-4 font-poppins">
            8. Potential Risks:
          </h2>
          <div>
            <label
              htmlFor="potentialRisks"
              className="block text-sm font-medium text-gray-600 mb-2"
            >
              Potential Risks
            </label>
            <textarea
              id="potentialRisks"
              className="block w-full h-[65px] border border-[#00000080] rounded-md lg:text-[14px] sm:text-[12px] italic px-3 py-2 text-[#333333] opacity-30"
              onChange={(e) => setPotentialRisks([e.target.value])}
              placeholder="List any potential risks here"
              aria-label="Potential Risks"
            />
          </div>
        </section>

        {/* Potential Mitigants */}
        <section className="mb-6">
          <h2 className="lg:text-[20px] sm:text-md font-semibold text-[#008B4D] mb-4 font-poppins">
            9. Potential Mitigants:
          </h2>
          <div>
            <label
              htmlFor="potentialMitigants"
              className="block text-sm font-medium text-gray-600 mb-2"
            >
              Potential Mitigants
            </label>
            <textarea
              id="potentialMitigants"
              className="block w-full h-[65px] border border-[#00000080] rounded-md lg:text-[14px] sm:text-[12px] italic px-3 py-2 text-[#333333] opacity-30"
              onChange={(e) => setPotentialMitigants([e.target.value])}
              placeholder="List any potential mitigants here"
              aria-label="Potential Mitigants"
            />
          </div>
        </section>

        {/* Generate Analytics Button */}
        <div className="mt-10">
          <PrimaryButton onClick={handleGenerateAnalytics}>
            Generate Analytics
          </PrimaryButton>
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
