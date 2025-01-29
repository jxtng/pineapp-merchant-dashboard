"use client";

import { ChangeEvent, useState, useEffect } from "react";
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

  const { updateAnalytics } = useAiAnalyticsQueries();

  const [isFormValid, setIsFormValid] = useState(false);
  const [validationMessages, setValidationMessages] = useState({
    revenue: "",
    turnoverRate: "",
    growthRateValue: "",
    growthRateDuration: "",
    monthlyExpensesValue: "",
    customerAcquisitionCost: "",
    customerLifetimeValue: "",
    marketSize: "",
    potentialRisks: "",
    potentialMitigants: "",
  });

  useEffect(() => {
    const checkFormValidity = () => {
      const isValid =
        monthlyRevenue[0].revenue > 0 &&
        monthlyRevenue[0].customer_turnover_rate > 0 &&
        growthRate.value > 0 &&
        growthRate.duration > 0 &&
        monthlyExpenses.value > 0 &&
        customerAcquisitionCost.value > 0 &&
        customerLifetimeValue.value > 0 &&
        marketSize > 0 &&
        potentialRisks[0].trim() !== "" &&
        potentialMitigants[0].trim() !== "";

      setIsFormValid(isValid);
    };

    checkFormValidity();
  }, [
    monthlyRevenue,
    growthRate,
    monthlyExpenses,
    customerAcquisitionCost,
    customerLifetimeValue,
    marketSize,
    potentialRisks,
    potentialMitigants,
  ]);

  const handleFileUpload = (
    event: ChangeEvent<HTMLInputElement>,
    type: "profitLoss" | "balanceSheet"
  ) => {
    const file = event.target.files?.[0];
    setUploadedFiles((prev) => ({ ...prev, [type]: file?.name || null }));
  };

  const handleGenerateAnalytics = async () => {
    if (!isFormValid) return;

    setIsModalOpen(true);
    const requestData = {
      pl_statement: uploadedFiles.profitLoss || "",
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
      await updateAnalytics.mutateAsync(requestData);
      setIsGenerationCompletedModalOpen(true);
    } catch (error) {
      console.error("Error generating analytics:", error);
      setIsModalOpen(false);
    }
  };

  const handleInputChange = (
    setter: React.Dispatch<React.SetStateAction<any>>,
    field: string,
    value: string | number
  ) => {
    setter((prev: any) => ({
      ...prev,
      [field]: value,
    }));
  };

  const validateField = (fieldName: string) => {
    let message = "";
    switch (fieldName) {
      case "revenue":
        if (monthlyRevenue[0].revenue <= 0) message = "Revenue is required.";
        break;
      case "turnoverRate":
        if (monthlyRevenue[0].customer_turnover_rate <= 0)
          message = "Customer turnover rate is required.";
        break;
      case "growthRateValue":
        if (growthRate.value <= 0) message = "Growth rate value is required.";
        break;
      case "growthRateDuration":
        if (growthRate.duration <= 0)
          message = "Growth rate duration is required.";
        break;
      case "monthlyExpensesValue":
        if (monthlyExpenses.value <= 0)
          message = "Monthly expenses value is required.";
        break;
      case "customerAcquisitionCost":
        if (customerAcquisitionCost.value <= 0)
          message = "Customer acquisition cost is required.";
        break;
      case "customerLifetimeValue":
        if (customerLifetimeValue.value <= 0)
          message = "Customer lifetime value is required.";
        break;
      case "marketSize":
        if (marketSize <= 0) message = "Market size is required.";
        break;
      case "potentialRisks":
        if (potentialRisks[0].trim() === "")
          message = "Potential risks are required.";
        break;
      case "potentialMitigants":
        if (potentialMitigants[0].trim() === "")
          message = "Potential mitigants are required.";
        break;
      default:
        break;
    }
    setValidationMessages((prev) => ({ ...prev, [fieldName]: message }));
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
            {/* Profit & Loss Statement */}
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

            {/* Balance Sheet */}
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
                className="block w-full h-[65px] border border-[#00000080] rounded-md lg:text-[14px] sm:text-[12px] italic px-3 py-2 text-[#333333] "
                onChange={(e) => {
                  setMonthlyRevenue((prev) =>
                    prev.map((item) =>
                      item.month === 1
                        ? { ...item, revenue: parseFloat(e.target.value) }
                        : item
                    )
                  );
                  validateField("revenue");
                }}
                aria-label="Monthly Revenue Turnover"
              />
              {validationMessages.revenue && (
                <p className="text-sm text-red-500">{validationMessages.revenue}</p>
              )}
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
                className="block w-full h-[65px] border border-[#00000080] rounded-md lg:text-[14px] sm:text-[12px] italic px-3 py-2 text-[#333333] "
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
                  validateField("turnoverRate");
                }}
                aria-label="Customer Turnover Rate"
              />
              {validationMessages.turnoverRate && (
                <p className="text-sm text-red-500">
                  {validationMessages.turnoverRate}
                </p>
              )}
            </div>
          </div>
        </section>

        {/* Growth Rate */}
        <section className="mb-6">
          <h2 className="lg:text-[20px] sm:text-md font-semibold text-[#008B4D] mb-4 font-poppins">
            3. Growth Rate:
          </h2>
          <div className="grid md:grid-cols-2 gap-4 mb-2">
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
                placeholder="e.g., 15%"
                className="block w-full h-[65px] border border-[#00000080] rounded-md lg:text-[14px] sm:text-[12px] italic px-3 py-2 text-[#333333] "
                onChange={(e) => {
                  setGrowthRate((prev) => ({
                    ...prev,
                    value: parseFloat(e.target.value),
                  }));
                  validateField("growthRateValue");
                }}
                aria-label="Growth Rate Value"
              />
              {validationMessages.growthRateValue && (
                <p className="text-sm text-red-500">{validationMessages.growthRateValue}</p>
              )}
            </div>
            <div>
              <label
                htmlFor="growthRateDuration"
                className="block text-sm font-medium text-gray-600 mb-2"
              >
                Growth Rate Duration (in months)
              </label>
              <input
                id="growthRateDuration"
                type="number"
                placeholder="e.g., 12 months"
                className="block w-full h-[65px] border border-[#00000080] rounded-md lg:text-[14px] sm:text-[12px] italic px-3 py-2 text-[#333333] "
                onChange={(e) => {
                  setGrowthRate((prev) => ({
                    ...prev,
                    duration: parseFloat(e.target.value),
                  }));
                  validateField("growthRateDuration");
                }}
                aria-label="Growth Rate Duration"
              />
              {validationMessages.growthRateDuration && (
                <p className="text-sm text-red-500">{validationMessages.growthRateDuration}</p>
              )}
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
                placeholder="e.g., #30,000,000"
                className="block w-full h-[65px] border border-[#00000080] rounded-md lg:text-[14px] sm:text-[12px] italic px-3 py-2 text-[#333333] "
                onChange={(e) => {
                  setMonthlyExpenses({
                    ...monthlyExpenses,
                    value: parseFloat(e.target.value),
                  });
                  validateField("monthlyExpensesValue");
                }}
                aria-label="Monthly Expenses Value"
              />
              {validationMessages.monthlyExpensesValue && (
                <p className="text-sm text-red-500">
                  {validationMessages.monthlyExpensesValue}
                </p>
              )}
            </div>
        </section>
        <section className="mb-6">
          <h2 className="lg:text-[20px] sm:text-md font-semibold text-[#008B4D] mb-4 font-poppins">
            5. Customer Acquisition Cost:
          </h2>
            <div>
              <label
                htmlFor="customerAcquisitionCost"
                className="block text-sm font-medium text-gray-600 mb-2"
              >
                Customer Acquisition Cost (CAC)
              </label>
              <input
                id="customerAcquisitionCost"
                type="number"
                placeholder="e.g., #20,000"
                className="block w-full h-[65px] border border-[#00000080] rounded-md lg:text-[14px] sm:text-[12px] italic px-3 py-2 text-[#333333] "
                onChange={(e) => {
                  setCustomerAcquisitionCost({
                    ...customerAcquisitionCost,
                    value: parseFloat(e.target.value),
                  });
                  validateField("customerAcquisitionCost");
                }}
                aria-label="Customer Acquisition Cost"
              />
              {validationMessages.customerAcquisitionCost && (
                <p className="text-sm text-red-500">
                  {validationMessages.customerAcquisitionCost}
                </p>
              )}
            </div>
        </section>

        {/* Customer Lifetime Value */}
        <section className="mb-6">
          <h2 className="lg:text-[20px] sm:text-md font-semibold text-[#008B4D] mb-4 font-poppins">
            6. Customer Lifetime Value (CLV):
          </h2>
            <div>
              <label
                htmlFor="customerLifetimeValue"
                className="block text-sm font-medium text-gray-600 mb-2"
              >
                Customer Lifetime Value (CLV)
              </label>
              <input
                id="customerLifetimeValue"
                type="number"
                placeholder="e.g., #100,000"
                className="block w-full h-[65px] border border-[#00000080] rounded-md lg:text-[14px] sm:text-[12px] italic px-3 py-2 text-[#333333] "
                onChange={(e) => {
                  setCustomerLifetimeValue({
                    ...customerLifetimeValue,
                    value: parseFloat(e.target.value),
                  });
                  validateField("customerLifetimeValue");
                }}
                aria-label="Customer Lifetime Value"
              />
              {validationMessages.customerLifetimeValue && (
                <p className="text-sm text-red-500">
                  {validationMessages.customerLifetimeValue}
                </p>
              )}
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
                Market Size (in value)
              </label>
              <input
                id="marketSize"
                type="number"
                placeholder="e.g., #500,000,000"
                className="block w-full h-[65px] border border-[#00000080] rounded-md lg:text-[14px] sm:text-[12px] italic px-3 py-2 text-[#333333] "
                onChange={(e) => {
                  setMarketSize(parseFloat(e.target.value));
                  validateField("marketSize");
                }}
                aria-label="Market Size"
              />
              {validationMessages.marketSize && (
                <p className="text-sm text-red-500">{validationMessages.marketSize}</p>
              )}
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
                List Potential Risks
              </label>
              <textarea
                id="potentialRisks"
                placeholder="e.g., economic downturn, market shifts"
                className="block w-full h-[65px] border border-[#00000080] rounded-md lg:text-[14px] sm:text-[12px] italic px-3 py-2 text-[#333333] "
                onChange={(e) => {
                  setPotentialRisks([e.target.value]);
                  validateField("potentialRisks");
                }}
                aria-label="Potential Risks"
              />
              {validationMessages.potentialRisks && (
                <p className="text-sm text-red-500">
                  {validationMessages.potentialRisks}
                </p>
              )}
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
                List Potential Mitigants
              </label>
              <textarea
                id="potentialMitigants"
                placeholder="e.g., cost-cutting measures, diversification"
                className="block w-full h-[65px] border border-[#00000080] rounded-md lg:text-[14px] sm:text-[12px] italic px-3 py-2 text-[#333333] "
                onChange={(e) => {
                  setPotentialMitigants([e.target.value]);
                  validateField("potentialMitigants");
                }}
                aria-label="Potential Mitigants"
              />
              {validationMessages.potentialMitigants && (
                <p className="text-sm text-red-500">
                  {validationMessages.potentialMitigants}
                </p>
              )}
            </div>
        </section>

        <div className="flex justify-center mt-6">
          <PrimaryButton
            onClick={handleGenerateAnalytics}
            disabled={!isFormValid}
            className={`${
              !isFormValid
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-green-600 cursor-pointer"
            } text-white px-6 py-2 rounded-full`}
          >
            Generate Analytics
          </PrimaryButton>
        </div>
        {isModalOpen && (
          <div
            className={`${
              isModalOpen ? "block" : "hidden"
            } fixed inset-0 bg-[#00000090] z-[9999]`}
          >
                  <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        iconPath={analysisLoadingIcon}
      />
          </div>
        )}

        {isGenerationCompletedModalOpen && (
          <div
            className={`${
              isGenerationCompletedModalOpen ? "block" : "hidden"
            } fixed inset-0 bg-[#00000090] z-[9999]`}
          >
            <GenerationCompletedModal
            isOpen={isGenerationCompletedModalOpen}
              onClose={() => setIsGenerationCompletedModalOpen(false)}
             completionImagePath={successCheckImage}
            />
          </div>
        )}
      </div>
    </div>
  );
}
