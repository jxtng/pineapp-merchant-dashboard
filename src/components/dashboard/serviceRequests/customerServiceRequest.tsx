"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { FaSearch, FaArrowLeft } from "react-icons/fa";
import { serviceCategories } from "@/src/mocks/serviceRequestsMock";
import { PrimaryButton } from "@/src/components/button/button";
import Empty from "../../Empty";
import ServicePackageSelector from "./servicePackageSelector";
import CustomerServiceForm from "./customerServiceForm";

function CustomerServiceRequest() {
  const router = useRouter();
  const [searchKeyword, setSearchKeyword] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<any | null>(null);
  const [selectedPackage, setSelectedPackage] = useState<any | null>(null);
  const [step, setStep] = useState<"categories" | "packages" | "form">(
    "categories"
  );

  // Filter categories based on search keyword
  const filteredCategories = serviceCategories.filter((category) => {
    const matchesSearch =
      searchKeyword === "" ||
      category.name.toLowerCase().includes(searchKeyword.toLowerCase()) ||
      category.description.toLowerCase().includes(searchKeyword.toLowerCase());
    return matchesSearch;
  });

  // Handle selecting a category
  const handleCategorySelect = (category: any) => {
    setSelectedCategory(category);
    setStep("packages");
  };

  // Handle selecting a package
  const handlePackageSelect = (packageOption: any) => {
    setSelectedPackage(packageOption);
    setStep("form");
  };

  // Reset everything and go back to categories
  const handleReset = () => {
    setSelectedCategory(null);
    setSelectedPackage(null);
    setStep("categories");
  };

  // Go back to the previous step
  const handleBack = () => {
    if (step === "packages") {
      setSelectedCategory(null);
      setStep("categories");
    } else if (step === "form") {
      setSelectedPackage(null);
      setStep("packages");
    }
  };

  return (
    <div className="font-manrope p-4">
      {/* Header section */}
      <div className="flex justify-between items-start mb-6">
        <div className="space-y-10">
          <h1 className="text-2xl font-bold">Request Service for Customers</h1>
          <p className="text-gray-600">
            {step === "categories"
              ? "Select a service category to get started."
              : step === "packages"
              ? "Select a service package for the selected category."
              : "Fill in the customer details to complete the service request."}
          </p>
        </div>

        {step === "categories" && (
          <PrimaryButton
            size="sm"
            width="w-fit"
            variant="transparent"
            onClick={() => router.back()}
          >
            Back to Service Requests
          </PrimaryButton>
        )}
      </div>

      {/* Step indicator */}
      <div className="mb-6">
        <div className="flex items-center w-full">
          <div
            className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center ${
              step === "categories"
                ? "bg-[#008B4D] text-white"
                : "bg-green-100 text-[#008B4D]"
            }`}
          >
            1
          </div>
          <div
            className={`h-0.5 flex-grow ${
              step === "categories" ? "bg-gray-300" : "bg-[#008B4D]"
            }`}
          ></div>
          <div
            className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center ${
              step === "packages"
                ? "bg-[#008B4D] text-white"
                : step === "form"
                ? "bg-green-100 text-[#008B4D]"
                : "bg-gray-200 text-gray-600"
            }`}
          >
            2
          </div>
          <div
            className={`h-0.5 flex-grow ${
              step === "form" ? "bg-[#008B4D]" : "bg-gray-300"
            }`}
          ></div>
          <div
            className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center ${
              step === "form"
                ? "bg-[#008B4D] text-white"
                : "bg-gray-200 text-gray-600"
            }`}
          >
            3
          </div>
        </div>

        <div className="flex items-center justify-between mt-2 text-sm px-1">
          <span
            className={
              step === "categories"
                ? "text-[#008B4D] font-medium"
                : "text-gray-600"
            }
          >
            Select Category
          </span>
          <span
            className={
              step === "packages"
                ? "text-[#008B4D] font-medium"
                : "text-gray-600"
            }
          >
            Select Package
          </span>
          <span
            className={
              step === "form" ? "text-[#008B4D] font-medium" : "text-gray-600"
            }
          >
            Customer Details
          </span>
        </div>
      </div>

      {/* Back button (for packages and form steps) */}
      {step !== "categories" && (
        <div className="mb-6 pt-6">
          <button
            type="button"
            onClick={handleBack}
            className="flex items-center gap-2 text-[#008B4D] hover:underline"
          >
            <FaArrowLeft size={12} /> Back to{" "}
            {step === "packages" ? "Categories" : "Packages"}
          </button>
        </div>
      )}

      {/* Content based on step */}
      {step === "categories" && (
        <>
          {/* Search bar */}
          <div className="mb-6 relative">
            <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search for service categories..."
              value={searchKeyword}
              onChange={(e) => setSearchKeyword(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-[#008B4D]"
            />
          </div>

          {/* Categories grid */}
          {filteredCategories.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {filteredCategories.map((category) => (
                <div
                  key={category._id}
                  className="border border-gray-200 rounded-lg p-4 bg-white hover:bg-green-50 hover:shadow-md transition-all cursor-pointer"
                  onClick={() => handleCategorySelect(category)}
                >
                  <div className="space-y-2 mb-4">
                    <div className="w-12 h-12 rounded-md bg-gray-100 flex justify-center items-center overflow-hidden mr-3">
                      <Image
                        src={category.icon || "/images/shopping-bag.png"}
                        width={28}
                        height={28}
                        alt={category.name}
                        className="object-contain"
                        onError={(e: any) => {
                          e.target.src = "/images/shopping-bag.png";
                        }}
                      />
                    </div>
                    <h3 className="font-bold text-lg">{category.name}</h3>
                  </div>
                  <p className="text-sm text-gray-600">
                    {category.description}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <Empty
              title="No categories found"
              description={`No service categories matching '${searchKeyword}'`}
            />
          )}
        </>
      )}

      {step === "packages" && selectedCategory && (
        <ServicePackageSelector
          category={selectedCategory}
          onSelect={handlePackageSelect}
        />
      )}

      {step === "form" && selectedPackage && selectedCategory && (
        <CustomerServiceForm
          category={selectedCategory}
          packageOption={selectedPackage}
          onReset={handleReset}
        />
      )}
    </div>
  );
}

export default CustomerServiceRequest;
