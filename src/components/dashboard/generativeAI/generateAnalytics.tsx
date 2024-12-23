"use client";

import { ChangeEvent, useState } from "react";
import Modal from "./analyticsLoadingModal";
import GenerationCompletedModal from "./generationCompletedModal";
import analysisLoadingIcon from '@/src/assets/dashboardIcons/analyticsIconLoading.svg';
import successCheckImage from '@/src/assets/dashboardIcons/successCheckImage.svg';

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
      <div className="max-w-5xl mx-auto bg-white shadow-md p-6">
        <h1 className="text-2xl text-center font-semibold text-[#333333] mb-6 font-manrope">
          Input Business Data for AI Analytics
        </h1>
        <p className="text-center italic text-[#008B4D] mb-4">
          Provide the following data points for accurate predictions and solutions tailored to your business
        </p>

        {/* Financial Data Section */}
        <section className="mb-6">
          <h2 className="text-lg font-semibold text-[#008B4D] mb-4 font-poppins">
            1. Financial Data Section:
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-2">
                Upload your Profit & Loss statement (PDF, Excel, or CSV):
              </label>
              <input
                type="file"
                accept=".pdf,.csv,.xlsx"
                className="block w-full text-sm text-gray-600 file:mr-4 file:py-2 file:px-4 file:border file:border-[#00000080] file:rounded file:text-sm file:font-semibold file:bg-input-green file:text-green-700 hover:file:bg-green-100"
                onChange={(e) => handleFileUpload(e, "profitLoss")}
              />
              {uploadedFiles.profitLoss && (
                <p className="text-sm text-green-600 mt-2">
                  Uploaded: {uploadedFiles.profitLoss}
                </p>
              )}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-2">
                Upload your balance sheet (PDF, Excel, or CSV):
              </label>
              <input
                type="file"
                accept=".pdf,.csv,.xlsx"
                className="block w-full text-sm text-gray-600 file:mr-4 file:py-2 file:px-4 file:border file:border-[#00000080] file:rounded file:text-sm file:font-semibold file:bg-input-green file:text-green-700 hover:file:bg-green-100"
                onChange={(e) => handleFileUpload(e, "balanceSheet")}
              />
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
          <h2 className="text-lg font-semibold text-[#008B4D] mb-4 font-poppins">
            2. Revenue Details:
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-2">
                Monthly Revenue Turnover:
              </label>
              <select className="block w-full border border-[#00000080] rounded-md text-sm px-3 py-2">
                <option value="">Select Month</option>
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
                placeholder="e.g., 50000"
                className="block w-full border border-[#00000080] rounded-md text-sm px-3 py-2"
              />
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-2">
                Customer Turnover Rate:
              </label>
              <select className="block w-full border border-[#00000080] rounded-md text-sm px-3 py-2">
                <option value="">Select Customer Turnover</option>
                <option value="january">High</option>
                <option value="february">Medium</option>
                <option value="march">Low</option>
              </select>
            </div>
            <div>
              <button
                className="mt-4 text-sm text-green-700 hover:underline"
                onClick={() => alert("Add another month clicked!")}
              >
                + Add Another Month
              </button>
            </div>
          </div>
        </section>

        {/* Business Performance Metrics */}
        <section className="mb-6">
          <h2 className="text-lg font-semibold text-[#008B4D] mb-4 font-poppins">
            3. Business Performance Metrics:
          </h2>
          <div className="grid md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-2">
                Growth Rate Over the Last 3 Years (%):
              </label>
              <input
                type="number"
                placeholder="e.g., 15"
                className="block w-full border border-[#00000080] rounded-md text-sm px-3 py-2"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-2">
                Average Monthly Expenses ($):
              </label>
              <input
                type="number"
                placeholder="e.g., 10000"
                className="block w-full border border-[#00000080] rounded-md text-sm px-3 py-2"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-2">
                Customer Acquisition Cost (CAC):
              </label>
              <input
                type="number"
                placeholder="e.g., 25"
                className="block w-full border border-[#00000080] rounded-md text-sm px-3 py-2"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-2">
                Lifetime Value of a Customer (LTV):
              </label>
              <input
                type="number"
                placeholder="e.g., 35000"
                className="block w-full border border-[#00000080] rounded-md text-sm px-3 py-2"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-2">
                Market Size or Potential:
              </label>
              <input
                type="number"
                placeholder="e.g., 500000 customers"
                className="block w-full border border-[#00000080] rounded-md text-sm px-3 py-2"
              />
            </div>
          </div>
        </section>

        {/* Potential Risks */}
        <section className="mb-6">
          <h2 className="text-lg font-semibold text-[#008B4D] mb-4 font-poppins">
            4. Potential Risks:
          </h2>
          <select className="block w-full border border-[#00000080] rounded-md text-sm px-3 py-2">
            <option value="">Select common business risks</option>
            <option value="competition">Describe any other risks specific to your business operations</option>
            <option value="market">Economic downturns (Market & Economic Risks)</option>
            <option value="compliance">Operational inefficiencies (Operational Risks)</option>
            <option value="market">Declining customer demand (Customer & Market-Related Risks)</option>
            <option value="compliance">Cash flow issues (Financial Risks)</option>
            <option value="compliance">Intense market competition (Competitive Risks)</option>
            <option value="market">Natural disasters (e.g., floods, fires) (Environmental Risks)</option>
          </select>
        </section>

        {/* Mitigants */}
        <section className="mb-6">
          <h2 className="text-lg font-semibold text-[#008B4D] mb-4 font-poppins">
            5. Mitigants:
          </h2>
          <select className="block w-full border border-[#00000080] rounded-md text-sm px-3 py-2">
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
        </section>

        {/* Generate Analytics */}
        <div className="flex justify-center">
          <button
            className="bg-mid-green text-white text-sm py-2 px-12 rounded-md hover:bg-light-green transition duration-300"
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
