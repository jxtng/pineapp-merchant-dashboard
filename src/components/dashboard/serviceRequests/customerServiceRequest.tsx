"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { FaSearch, FaArrowLeft } from "react-icons/fa";
import { PrimaryButton } from "@/components/button/button";
import Empty from "../../Empty";
import ServicePackageSelector from "./servicePackageSelector";
import CustomerServiceForm from "./customerServiceForm";
import useServiceQueries from "@/hooks/dashboardQueries/serviceQueries";
import LegacySpinner from "../../spinner";
import { notify } from "@/lib/utils";

// Define interface for category object
interface ServiceCategory {
  _id: string;
  name: string;
  description: string;
  icon?: string;
  options?: Array<any>;
  [key: string]: any; // For any additional properties
}

function CustomerServiceRequest() {
  const router = useRouter();
  const [searchKeyword, setSearchKeyword] = useState("");
  const [selectedCategory, setSelectedCategory] =
    useState<ServiceCategory | null>(null);
  const [selectedPackage, setSelectedPackage] = useState<any | null>(null);
  const [step, setStep] = useState<"categories" | "packages" | "form">(
    "categories",
  );

  // Use service queries hooks
  const { allServiceCategories, allServices } = useServiceQueries();

  // Create state for the services under the selected category
  const [categoryServices, setCategoryServices] = useState<any[]>([]);

  // Fetch services under selected category
  useEffect(() => {
    if (selectedCategory && allServices.data?.services) {
      const services = allServices.data.services.filter(
        (service: any) =>
          service.category._id === selectedCategory._id && service.availability,
      );

      setCategoryServices(services);
    }
  }, [selectedCategory, allServices.data?.services]);

  // Filter categories based on search keyword
  const filteredCategories =
    allServiceCategories.data?.filter((category: ServiceCategory) => {
      const matchesSearch =
        searchKeyword === "" ||
        category.name.toLowerCase().includes(searchKeyword.toLowerCase()) ||
        category.description
          .toLowerCase()
          .includes(searchKeyword.toLowerCase());
      return matchesSearch;
    }) || [];

  // Handle selecting a category
  const handleCategorySelect = (category: ServiceCategory) => {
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

    // Navigate back to service requests page
    router.push("/dashboard/service-requests");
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
    <div className="p-4">
      {/* Header section */}
      <div className="mb-6 flex items-start justify-between">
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
            className="w-fit"
            variant="transparent"
            onClick={() => router.push("/dashboard/service-requests")}
          >
            Back to Service Requests
          </PrimaryButton>
        )}
      </div>

      {/* Step indicator */}
      <div className="mb-6">
        <div className="flex w-full items-center">
          <div
            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
              step === "categories"
                ? "bg-primary text-white"
                : "bg-green-100 text-primary"
            }`}
          >
            1
          </div>
          <div
            className={`h-0.5 grow ${
              step === "categories" ? "bg-gray-300" : "bg-primary"
            }`}
          ></div>
          <div
            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
              step === "packages"
                ? "bg-primary text-white"
                : step === "form"
                  ? "bg-green-100 text-primary"
                  : "bg-gray-200 text-gray-600"
            }`}
          >
            2
          </div>
          <div
            className={`h-0.5 grow ${
              step === "form" ? "bg-primary" : "bg-gray-300"
            }`}
          ></div>
          <div
            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
              step === "form"
                ? "bg-primary text-white"
                : "bg-gray-200 text-gray-600"
            }`}
          >
            3
          </div>
        </div>

        <div className="mt-2 flex items-center justify-between px-1 text-sm">
          <span
            className={
              step === "categories"
                ? "font-medium text-primary"
                : "text-gray-600"
            }
          >
            Select Category
          </span>
          <span
            className={
              step === "packages" ? "font-medium text-primary" : "text-gray-600"
            }
          >
            Select Package
          </span>
          <span
            className={
              step === "form" ? "font-medium text-primary" : "text-gray-600"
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
            className="flex items-center gap-2 link"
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
          <div className="relative mb-6">
            <FaSearch className="absolute top-1/2 left-4 -translate-y-1/2 transform text-gray-400" />
            <input
              type="text"
              placeholder="Search for service categories..."
              value={searchKeyword}
              onChange={(e) => setSearchKeyword(e.target.value)}
              className="w-full rounded-lg border border-gray-300 py-3 pr-4 pl-12 focus:ring-1 focus:ring-primary focus:outline-none"
            />
          </div>

          {allServiceCategories.isLoading ? (
            <div className="flex h-64 items-center justify-center">
              <LegacySpinner size="size-12" />
            </div>
          ) : filteredCategories.length > 0 ? (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredCategories.map((category: ServiceCategory) => (
                <div
                  key={category._id}
                  className="cursor-pointer rounded-lg border border-gray-200 bg-white p-4 transition-all hover:bg-green-50 hover:shadow-md"
                  onClick={() => handleCategorySelect(category)}
                >
                  <div className="mb-4 space-y-2">
                    <div className="mr-3 flex h-12 w-12 items-center justify-center overflow-hidden rounded-md bg-gray-100">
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
                    <h3 className="text-lg font-bold">{category.name}</h3>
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
              description={
                searchKeyword
                  ? `No service categories matching '${searchKeyword}'`
                  : "No service categories available"
              }
            />
          )}
        </>
      )}

      {step === "packages" &&
        selectedCategory &&
        (allServices.isLoading ? (
          <div className="flex h-64 items-center justify-center">
            <LegacySpinner size="size-12" />
          </div>
        ) : (
          <ServicePackageSelector
            category={selectedCategory}
            services={categoryServices}
            onSelect={handlePackageSelect}
          />
        ))}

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
