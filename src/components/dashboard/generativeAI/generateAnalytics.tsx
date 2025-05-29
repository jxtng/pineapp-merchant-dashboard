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
import useAiAnalyticsQueries from "@/src/hooks/dashboardQueries/aiAnalyticsQueries";
import { PrimaryButton } from "../../button/button";
import AnalyticsDropdown from "../../select/AnalyticsDropdown";
import MultiAnalyticsDropdown from "../../select/MultiAnalyticsDropdown";
import FileUpload from "../../inputs/FileUpload";
import { BiCalendar } from "react-icons/bi";

// Default options for dropdowns
const DEFAULT_RISKS = [
  "Economic downturn",
  "Regulatory changes",
  "Market shifts",
  "Supply chain disruption",
  "Cyber security threats",
  "Competitive pressure",
  "Currency fluctuation",
  "Technology obsolescence",
];

const DEFAULT_MITIGANTS = [
  "Diversification",
  "Cost-cutting",
  "Insurance",
  "Emergency fund",
  "Strategic partnerships",
  "Market research",
  "Staff training",
  "Process automation",
];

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
  potentialRisks: string[];
  potentialMitigants: string[];
}

export default function GenerateAnalytics() {
  const router = useRouter();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { updateAnalytics, createAnalytics } = useAiAnalyticsQueries();
  const [isGenerationCompletedModalOpen, setIsGenerationCompletedModalOpen] =
    useState(false);
  const [analyticsId, setAnalyticsId] = useState<string>("");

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
      potentialRisks: DEFAULT_RISKS.length > 0 ? [DEFAULT_RISKS[0]] : [],
      potentialMitigants:
        DEFAULT_MITIGANTS.length > 0 ? [DEFAULT_MITIGANTS[0]] : [],
    },
    validationSchema,
    onSubmit: async (values) => {
      setIsModalOpen(true);

      const formData = new FormData();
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
      };

      try {
        const response = await createAnalytics.mutateAsync(requestData);

        const newAnalyticsId = response?.data?.analysis?._id || "";
        setAnalyticsId(newAnalyticsId);
        setIsGenerationCompletedModalOpen(true);

        // Reset form to initial values after successful submission
        formik.resetForm({
          values: {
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
            potentialRisks: DEFAULT_RISKS.length > 0 ? [DEFAULT_RISKS[0]] : [],
            potentialMitigants:
              DEFAULT_MITIGANTS.length > 0 ? [DEFAULT_MITIGANTS[0]] : [],
          },
        });
      } catch (error) {
        console.error("Error generating analytics:", error);
      } finally {
        setIsModalOpen(false);
      }
    },
  });
  const fileToDataUrl = (file: File): Promise<string> => {
    return new Promise((resolve) => {
      if (!file) {
        resolve("");
        return;
      }

      const reader = new FileReader();
      reader.onloadend = () => {
        // This will give you a data URI (base64 encoded string) that can be sent to the server
        const dataUri = reader.result as string;
        resolve(dataUri);
      };
      reader.readAsDataURL(file);
    });
  };
  return (
    <div className="text-neutral-800">
      <div className="w-full max-w-5xl mx-auto bg-white p-6 rounded-lg shadow-sm">
        <div className="flex justify-center mb-10">
          <PrimaryButton
            onClick={() => {
              router.push("/dashboard/generate-analytics/PredictionResults");
            }}
            className="bg-primary text-white px-6 py-2 rounded-full hover:bg-[#006B3D] transition-colors flex items-center gap-2 !w-fit"
          >
            <BiCalendar className="text-lg" />
            View Past Predictions
          </PrimaryButton>
        </div>
        <h1 className="text-2xl text-center font-semibold text-neutral-800 mb-6 font-manrope">
          Input Business Data for AI Analytics
        </h1>
        <p className="text-center sm:text-md text-primary mb-4">
          Provide the following data points for accurate predictions and
          solutions tailored to your business
        </p>
        <form onSubmit={formik.handleSubmit}>
          <section className="mb-6">
            <h2 className="sm:text-md font-semibold text-primary mb-4 font-poppins">
              1. Financial Data Section:
            </h2>{" "}
            <div className="grid md:grid-cols-2 gap-4">
              <FileUpload
                id="plStatement"
                label="Upload your P&L statement (Optional)"
                accept=".pdf,.csv,.xlsx"
                value={formik.values.profitLoss}
                onChange={(file) => formik.setFieldValue("profitLoss", file)}
                placeholder="Upload your Profit & Loss statement"
              />

              <FileUpload
                id="balanceSheet"
                label="Upload your balance sheet (Optional)"
                accept=".pdf,.csv,.xlsx"
                value={formik.values.balanceSheet}
                onChange={(file) => formik.setFieldValue("balanceSheet", file)}
                placeholder="Upload your balance sheet"
              />
            </div>
          </section>
          <section className="mb-6">
            <h2 className="sm:text-md font-semibold text-primary mb-4 font-poppins">
              2. Revenue Details:
            </h2>
            <div className="grid md:grid-cols-2 gap-4 mb-2 ">
              <InputField
                id="monthlyRevenue"
                label="Monthly Revenue Turnover"
                type="number"
                placeholder="e.g., 60,000,000"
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
          <section className="mb-6">
            <h2 className="sm:text-md font-semibold text-primary mb-4 font-poppins">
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
          <section className="mb-6">
            <h2 className="sm:text-md font-semibold text-primary mb-4 font-poppins">
              4. Monthly Expenses:
            </h2>
            <div>
              <InputField
                id="monthlyExpensesValue"
                label="Monthly Expenses Value"
                type="number"
                placeholder="e.g., 30,000,000"
                error={formik.errors.monthlyExpensesValue}
                touched={formik.touched.monthlyExpensesValue}
                {...formik.getFieldProps("monthlyExpensesValue")}
              />
            </div>
          </section>{" "}
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <section>
              <h2 className="sm:text-md font-semibold text-primary mb-4 font-poppins">
                5. Customer Acquisition Cost:
              </h2>
              <div>
                <InputField
                  id="customerAcquisitionCost"
                  label="Customer Acquisition Cost (CAC)"
                  type="number"
                  placeholder="e.g., 20,000"
                  error={formik.errors.customerAcquisitionCost}
                  touched={formik.touched.customerAcquisitionCost}
                  {...formik.getFieldProps("customerAcquisitionCost")}
                />
              </div>
            </section>
            <section>
              <h2 className="sm:text-md font-semibold text-primary mb-4 font-poppins">
                6. Customer Lifetime Value (CLV):
              </h2>
              <div>
                <InputField
                  id="customerLifetimeValue"
                  label="Customer Lifetime Value (CLV)"
                  type="number"
                  placeholder="e.g., 100,000"
                  error={formik.errors.customerLifetimeValue}
                  touched={formik.touched.customerLifetimeValue}
                  {...formik.getFieldProps("customerLifetimeValue")}
                />
              </div>
            </section>
          </div>
          {/* Market Size */}
          <section className="mb-6">
            <h2 className="sm:text-md font-semibold text-primary mb-4 font-poppins">
              7. Market Size:
            </h2>
            <div>
              <InputField
                id="marketSize"
                label="Market Size (in value)"
                type="number"
                placeholder="e.g., 500,000,000"
                error={formik.errors.marketSize}
                touched={formik.touched.marketSize}
                {...formik.getFieldProps("marketSize")}
              />
            </div>
          </section>{" "}
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <section>
              <h2 className="sm:text-md font-semibold text-primary mb-4">
                8. Potential Risks:
              </h2>
              <MultiAnalyticsDropdown
                label="Select common business risks"
                defaultOptions={DEFAULT_RISKS}
                storageKey="analytics-risks"
                values={formik.values.potentialRisks}
                onChange={(values: string[]) =>
                  formik.setFieldValue("potentialRisks", values)
                }
                error={formik.errors.potentialRisks as string}
              />
            </section>
            <section>
              <h2 className="italics sm:text-md font-semibold text-primary mb-4">
                9. Potential Mitigants:
              </h2>
              <MultiAnalyticsDropdown
                label="Select predefined solutions"
                defaultOptions={DEFAULT_MITIGANTS}
                storageKey="analytics-mitigants"
                values={formik.values.potentialMitigants}
                onChange={(values: string[]) =>
                  formik.setFieldValue("potentialMitigants", values)
                }
                error={formik.errors.potentialMitigants as string}
              />
            </section>
          </div>
          <div className="flex justify-center mt-6">
            <PrimaryButton
              type="submit"
              disabled={formik.isSubmitting}
              className={`${
                formik.isSubmitting
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-green-600 cursor-pointer"
              } text-white px-6 py-2`}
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
            {" "}
            <GenerationCompletedModal
              isOpen={isGenerationCompletedModalOpen}
              onClose={() => setIsGenerationCompletedModalOpen(false)}
              completionImagePath={successCheckImage}
              analyticsId={analyticsId}
            />
          </div>
        )}
      </div>
    </div>
  );
}
