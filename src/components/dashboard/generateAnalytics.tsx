"use client";

import { ChangeEvent, useState } from "react";

export default function GenerateAnalytics() {
  const [uploadedFiles, setUploadedFiles] = useState<{
    profitLoss: string | null;
    balanceSheet: string | null;
  }>({
    profitLoss: null,
    balanceSheet: null,
  });

  const handleFileUpload = (
    event: ChangeEvent<HTMLInputElement>,
    type: "profitLoss" | "balanceSheet"
  ) => {
    const file = event.target.files?.[0];
    setUploadedFiles((prev) => ({ ...prev, [type]: file?.name || null }));
  };

  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4">
      <div className="max-w-5xl mx-auto bg-white shadow-md rounded-lg p-6">
        <h1 className="text-2xl font-semibold text-gray-800 mb-6">
          Input Business Data for AI Analytics
        </h1>
        <p className="text-gray-600 mb-4">
          Provide the following data points for accurate predictions and
          solutions tailored to your business
        </p>

        {/* Financial Data Section */}
        <section className="mb-6">
          <h2 className="text-lg font-semibold text-gray-700 mb-4">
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
                className="block w-full text-sm text-gray-600 file:mr-4 file:py-2 file:px-4 file:border-0 file:rounded file:text-sm file:font-semibold file:bg-green-50 file:text-green-700 hover:file:bg-green-100"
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
                className="block w-full text-sm text-gray-600 file:mr-4 file:py-2 file:px-4 file:border-0 file:rounded file:text-sm file:font-semibold file:bg-green-50 file:text-green-700 hover:file:bg-green-100"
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
          <h2 className="text-lg font-semibold text-gray-700 mb-4">
            2. Revenue Details:
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-2">
                Monthly Revenue Turnover:
              </label>
              <select
                className="block w-full border-gray-300 rounded-md text-sm px-3 py-2"
              >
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
                className="block w-full border-gray-300 rounded-md text-sm px-3 py-2"
              />
            </div>
          </div>
        </section>

        {/* Business Performance Metrics */}
        <section className="mb-6">
          <h2 className="text-lg font-semibold text-gray-700 mb-4">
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
                className="block w-full border-gray-300 rounded-md text-sm px-3 py-2"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-2">
                Average Monthly Expenses ($):
              </label>
              <input
                type="number"
                placeholder="e.g., 10000"
                className="block w-full border-gray-300 rounded-md text-sm px-3 py-2"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-2">
                Customer Acquisition Cost (CAC):
              </label>
              <input
                type="number"
                placeholder="e.g., 25"
                className="block w-full border-gray-300 rounded-md text-sm px-3 py-2"
              />
            </div>
          </div>
        </section>

        {/* Potential Risks */}
        <section className="mb-6">
          <h2 className="text-lg font-semibold text-gray-700 mb-4">
            4. Potential Risks:
          </h2>
          <div>
            <select className="block w-full border-gray-300 rounded-md text-sm px-3 py-2">
              <option value="">Select common business risks</option>
              <option value="competition">Competition</option>
              <option value="market">Market Changes</option>
              <option value="compliance">Compliance Issues</option>
            </select>
          </div>
        </section>

        {/* Submit Button */}
        <div className="flex justify-center">
          <button
            className="bg-green-600 text-white text-sm py-2 px-6 rounded-md hover:bg-green-700 transition duration-300"
            onClick={() => alert("AI Analytics Generated")}
          >
            Generate Analytics
          </button>
        </div>
      </div>
    </div>
  );
}
