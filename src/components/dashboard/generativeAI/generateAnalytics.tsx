"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useFormik } from "formik";
import * as Yup from "yup";
import { InputField } from "./InputField";
import Modal from "./analyticsLoadingModal";
import GenerationCompletedModal from "./generationCompletedModal";
import analysisLoadingIcon from "@/src/assets/dashboardIcons/analyticsIconLoading.svg";
import successCheckImage from "@/src/assets/dashboardIcons/successCheckImage.svg";
import uploadIcon from "@/src/assets/dashboardIcons/uploadIcon.png";
import Image from "next/image";
import useAiAnalyticsQueries from "@/src/hooks/dashboardQueries/aiAnalyticsQueries";
import { PrimaryButton } from "../../button/button";

interface FormValues {
  profitLoss: File | null;
  balanceSheet: File | null;
  monthlyRevenue: number;
  customerTurnoverRate: number;
  growthRateValue: number;
  growthRateDuration: number;
  monthlyExpensesValue: number;
  customerAcquisitionCost: number;
  customerLifetimeValue: number;
  marketSize: number;
  // potentialRisks: string;
  // potentialMitigants: string;
  potentialRisks: string[];
  potentialMitigants: string[];
}

export default function GenerateAnalytics() {
  const router = useRouter();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { updateAnalytics } = useAiAnalyticsQueries();
  const [isGenerationCompletedModalOpen, setIsGenerationCompletedModalOpen] =
    useState(false);

  const validationSchema = Yup.object({
    monthlyRevenue: Yup.number()
      .required("Monthly revenue is required")
      .positive("Must be a positive number"),
    customerTurnoverRate: Yup.number()
      .required("Customer turnover rate is required")
      .positive("Must be a positive number"),
    growthRateValue: Yup.number()
      .required("Growth rate value is required")
      .positive("Must be a positive number"),
    growthRateDuration: Yup.number()
      .required("Growth rate duration is required")
      .positive("Must be a positive number"),
    monthlyExpensesValue: Yup.number()
      .required("Monthly expenses value is required")
      .positive("Must be a positive number"),
    customerAcquisitionCost: Yup.number()
      .required("Customer acquisition cost is required")
      .positive("Must be a positive number"),
    customerLifetimeValue: Yup.number()
      .required("Customer lifetime value is required")
      .positive("Must be a positive number"),
    marketSize: Yup.number()
      .required("Market size is required")
      .positive("Must be a positive number"),
      potentialRisks: Yup.array()
            .of(Yup.string().required("Required"))
            .min(1, "At least one risk is required"),
          potentialMitigants: Yup.array()
            .of(Yup.string().required("Required"))
            .min(1, "At least one mitigant is required"),
    // potentialRisks: Yup.string().required("Potential risks are required"),
    // potentialMitigants: Yup.string().required(
    //   "Potential mitigants are required"
    // ),
  });

  const formik = useFormik<FormValues>({
    initialValues: {
      profitLoss: null,
      balanceSheet: null,
      monthlyRevenue: 0,
      customerTurnoverRate: 0,
      growthRateValue: 0,
      growthRateDuration: 0,
      monthlyExpensesValue: 0,
      customerAcquisitionCost: 0,
      customerLifetimeValue: 0,
      marketSize: 0,
      potentialRisks: [""],
      potentialMitigants: [""],
      // potentialRisks: "",
      // potentialMitigants: "",
    },
    validationSchema,
    onSubmit: async (values) => {
      setIsModalOpen(true);

      const formData = new FormData();

      // Convert files to data URLs if they exist
      const plStatementUrl = values.profitLoss
        ? await fileToDataUrl(values.profitLoss)
        : "";
      const balanceSheetUrl = values.balanceSheet
        ? await fileToDataUrl(values.balanceSheet)
        : "";

      const requestData = {
        pl_statement: plStatementUrl,
        balance_sheet: balanceSheetUrl,
        monthly_revenue: [
          {
            month: 1,
            revenue: values.monthlyRevenue,
            customer_turnover_rate: values.customerTurnoverRate,
          },
        ],
        growth_rate: {
          value: values.growthRateValue,
          duration: values.growthRateDuration,
        },
        monthly_expenses: {
          value: values.monthlyExpensesValue,
          duration: 1,
        },
        customer_acquisition_cost: {
          value: values.customerAcquisitionCost,
          duration: 1,
        },
        customer_lifetime_value: {
          value: values.customerLifetimeValue,
          duration: 1,
        },
        market_size: values.marketSize,
        potential_risks: values.potentialRisks,
        potential_mitigants: values.potentialMitigants,
        // potential_risks: [values.potentialRisks],
        // potential_mitigants: [values.potentialMitigants],
      };

      try {
        await updateAnalytics.mutateAsync(requestData);
        setIsGenerationCompletedModalOpen(true);
      } catch (error) {
        console.error("Error generating analytics:", error);
      } finally {
        setIsModalOpen(false);
      }
    },
  });

  const fileToDataUrl = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  };

  const handleFileChange = (
    event: React.ChangeEvent<HTMLInputElement>,
    fieldName: "profitLoss" | "balanceSheet"
  ) => {
    const file = event.currentTarget.files?.[0] || null;
    formik.setFieldValue(fieldName, file);
  };

  const handleAddField = (field: "potentialRisks" | "potentialMitigants") => {
    formik.setFieldValue(field, [...formik.values[field], ""]);
  };

  const handleRemoveField = (
    index: number,
    field: "potentialRisks" | "potentialMitigants"
  ) => {
    const updatedValues = [...formik.values[field]];
    updatedValues.splice(index, 1);
    formik.setFieldValue(field, updatedValues);
  };

  const handleSelectChange = (
    index: number,
    value: string,
    field: "potentialRisks" | "potentialMitigants"
  ) => {
    const updatedValues = [...formik.values[field]];
    updatedValues[index] = value;
    formik.setFieldValue(field, updatedValues);
  };

  return (
    <div className="min-h-screen text-[#333333] bg-gray-100 py-8 px-4">
      <div className="w-full mx-auto bg-white p-6">
        <div className="flex justify-end mb-4">
          <PrimaryButton
            onClick={() =>
              router.push("/merchant/generate-analytics/PredictionResults")
            }
            className="bg-[#008B4D] text-white px-6 py-2 rounded-full hover:bg-[#006B3D] transition-colors"
          >
            View Predictions
          </PrimaryButton>
        </div>

        <h1 className="text-2xl text-center font-semibold text-[#333333] mb-6 font-manrope">
          Input Business Data for AI Analytics
        </h1>
        <p className="text-center lg:text-[20px] sm:text-md text-[#008B4D] mb-4">
          Provide the following data points for accurate predictions and
          solutions tailored to your business
        </p>

        <form onSubmit={formik.handleSubmit}>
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
                    onChange={(e) => handleFileChange(e, "profitLoss")}
                    aria-label="Upload Profit & Loss statement"
                  />
                  <div className="pl-4 text-[#333333] lg:text-[14px] sm:text-[12px] font-medium text-sm">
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
                {formik.values.profitLoss && (
                  <p className="text-sm text-green-600 mt-2">
                    Uploaded: {formik.values.profitLoss.name}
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
                    onChange={(e) => handleFileChange(e, "balanceSheet")}
                    aria-label="Upload balance sheet"
                  />
                  <div className="pl-4 text-[#333333] lg:text-[14px] sm:text-[12px] font-medium text-sm">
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
                {formik.values.balanceSheet && (
                  <p className="text-sm text-green-600 mt-2">
                    Uploaded: {formik.values.balanceSheet.name}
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
            <div className="grid md:grid-cols-2 gap-4 mb-2 ">
              <InputField
                id="monthlyRevenue"
                label="Monthly Revenue Turnover"
                type="number"
                placeholder="e.g., #60,000,000"
                error={formik.errors.monthlyRevenue}
                touched={formik.touched.monthlyRevenue}
                {...formik.getFieldProps("monthlyRevenue")}
              />

              <InputField
                id="customerTurnoverRate"
                label="Customer Turnover Rate"
                type="number"
                placeholder="e.g., 10%"
                error={formik.errors.customerTurnoverRate}
                touched={formik.touched.customerTurnoverRate}
                {...formik.getFieldProps("customerTurnoverRate")}
              />
            </div>
          </section>

          {/* Growth Rate */}
          <section className="mb-6">
            <h2 className="lg:text-[20px] sm:text-md font-semibold text-[#008B4D] mb-4 font-poppins">
              3. Growth Rate:
            </h2>
            <div className="grid md:grid-cols-2 gap-4 mb-2">
              <InputField
                id="growthRateValue"
                label="Growth Rate Value"
                type="number"
                placeholder="e.g., 15%"
                error={formik.errors.growthRateValue}
                touched={formik.touched.growthRateValue}
                {...formik.getFieldProps("growthRateValue")}
              />
              <InputField
                id="growthRateDuration"
                label="Growth Rate Duration (in months)"
                type="number"
                placeholder="e.g., 12 months"
                error={formik.errors.growthRateDuration}
                touched={formik.touched.growthRateDuration}
                {...formik.getFieldProps("growthRateDuration")}
              />
            </div>
          </section>

          {/* Monthly Expenses */}
          <section className="mb-6">
            <h2 className="lg:text-[20px] sm:text-md font-semibold text-[#008B4D] mb-4 font-poppins">
              4. Monthly Expenses:
            </h2>
            <div>
              <InputField
                id="monthlyExpensesValue"
                label="Monthly Expenses Value"
                type="number"
                placeholder="e.g., #30,000,000"
                error={formik.errors.monthlyExpensesValue}
                touched={formik.touched.monthlyExpensesValue}
                {...formik.getFieldProps("monthlyExpensesValue")}
              />
            </div>
          </section>
          <section className="mb-6">
            <h2 className="lg:text-[20px] sm:text-md font-semibold text-[#008B4D] mb-4 font-poppins">
              5. Customer Acquisition Cost:
            </h2>
            <div>
              <InputField
                id="customerAcquisitionCost"
                label="Customer Acquisition Cost (CAC)"
                type="number"
                placeholder="e.g., #20,000"
                error={formik.errors.customerAcquisitionCost}
                touched={formik.touched.customerAcquisitionCost}
                {...formik.getFieldProps("customerAcquisitionCost")}
              />
            </div>
          </section>

          {/* Customer Lifetime Value */}
          <section className="mb-6">
            <h2 className="lg:text-[20px] sm:text-md font-semibold text-[#008B4D] mb-4 font-poppins">
              6. Customer Lifetime Value (CLV):
            </h2>
            <div>
              <InputField
                id="customerLifetimeValue"
                label="Customer Lifetime Value (CLV)"
                type="number"
                placeholder="e.g., #100,000"
                error={formik.errors.customerLifetimeValue}
                touched={formik.touched.customerLifetimeValue}
                {...formik.getFieldProps("customerLifetimeValue")}
              />
            </div>
          </section>

          {/* Market Size */}
          <section className="mb-6">
            <h2 className="lg:text-[20px] sm:text-md font-semibold text-[#008B4D] mb-4 font-poppins">
              7. Market Size:
            </h2>
            <div>
              <InputField
                id="marketSize"
                label="Market Size (in value)"
                type="number"
                placeholder="e.g., #500,000,000"
                error={formik.errors.marketSize}
                touched={formik.touched.marketSize}
                {...formik.getFieldProps("marketSize")}
              />
            </div>
          </section>

          {/* Potential Risks */}
          <section className="mb-6">
            <h2 className="lg:text-[20px] sm:text-md font-semibold text-[#008B4D] mb-4">
              8. Potential Risks:
            </h2>
            {formik.values.potentialRisks.map((risk, index) => (
              <div key={index} className="flex flex-row justify-between gap-2 items-center mb-2">
                <select
                  value={risk}
                  onChange={(e) =>
                    handleSelectChange(index, e.target.value, "potentialRisks")
                  }
                  className="block w-full h-[65px] border border-opacity-30 border-[0.5px] border-gray bg-opacity-30 rounded-md rounded-lg lg:text-[14px] sm:text-[12px] px-3 py-2 text-gray-600 outline-none focus:border-[#008B4D] transition duration-300 placeholder-gray-400 placeholder-opacity-50 "
                >
                  <option value="">Select Risk</option>
                  <option value="Economic downturn">Economic downturn</option>
                  <option value="Regulatory changes">Regulatory changes</option>
                  <option value="Market shifts">Market shifts</option>
                </select>
                <button
                  type="button"
                  onClick={() => handleRemoveField(index, "potentialRisks")}
                  className="text-red-600"
                >
                  ✖
                </button>
              </div>
              
            ))}
            <button
              type="button"
              onClick={() => handleAddField("potentialRisks")}
              className="rounded-md border-b-[1px] border-[#008B4D] [#333333] px-8 mt-2 text-sm  sm:mt-0"
              title="Click to add"
            >
              <span className="text-xlg">+</span> Add Another Potential Risk
            </button>
          </section>

          {/* Potential Mitigants */}
          <section className="mb-6">
            <h2 className="italics lg:text-[20px] sm:text-md font-semibold text-[#008B4D] mb-4">
              9. Potential Mitigants:
            </h2>
            {formik.values.potentialMitigants.map((mitigant, index) => (
              <div key={index} className="flex flex-col sm:flex-row items-center gap-2 items-center mb-2  w-full">
                <select
                  value={mitigant}
                  onChange={(e) =>
                    handleSelectChange(
                      index,
                      e.target.value,
                      "potentialMitigants"
                    )
                  }
                  className="block w-full h-[65px] border border-opacity-30 border-[0.5px] border-gray bg-opacity-50 rounded-md rounded-lg lg:text-[14px] sm:text-[12px] px-3 py-2 text-gray-600 outline-none focus:border-[#008B4D] transition duration-300 placeholder-gray-400 placeholder-opacity-50"
                >
                  <option value="">Select Mitigant</option>
                  <option value="Diversification">Diversification</option>
                  <option value="Cost-cutting">Cost-cutting</option>
                  <option value="Insurance">Insurance</option>
                </select>
                <button
                  type="button"
                  onClick={() => handleRemoveField(index, "potentialMitigants")}
                  className="text-red-600"
                >
                  ✖
                </button>
              </div>
            ))}
            <div className="flex flex-col sm:flex-row  items-center gap-2 w-full">
            <button
              type="button"
              onClick={() => handleAddField("potentialMitigants")}
              className="rounded-md border-b-[1px] border-[#008B4D] [#333333] px-8 text-sm mt-2 sm:mt-0"
              title="click to add" 
                >
               <span className="text-xlg">+</span> Add Another Mitigants
            </button>
          </div>
          </section>

          <div className="flex justify-center mt-6">
            <PrimaryButton
              type="submit"
              disabled={formik.isSubmitting}
              className={`${
                formik.isSubmitting
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-green-600 cursor-pointer"
              } text-white px-6 py-2 rounded-full`}
            >
              Generate Analytics
            </PrimaryButton>
          </div>
        </form>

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
