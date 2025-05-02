"use client";

import { useState } from "react";
import Image from "next/image";
import { FaSearch, FaCheck } from "react-icons/fa";
import {
  ServiceCategory,
  serviceOptions,
} from "@/src/mocks/serviceRequestsMock";
import { PrimaryButton } from "@/src/components/button/button";
import Empty from "../../Empty";

interface ServicePackageSelectorProps {
  category: ServiceCategory;
  onSelect: (packageOption: any) => void;
}

function ServicePackageSelector({
  category,
  onSelect,
}: ServicePackageSelectorProps) {
  const [searchKeyword, setSearchKeyword] = useState("");
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);

  // Get options for this category
  const categoryOptions = serviceOptions[category._id] || [];

  // Filter options based on search keyword
  const filteredOptions = categoryOptions.filter((option) => {
    const matchesSearch =
      searchKeyword === "" ||
      option.name.toLowerCase().includes(searchKeyword.toLowerCase());
    return matchesSearch;
  });

  // Handle selecting a package
  const handleSelect = (option: any) => {
    setSelectedOptionId(option._id);
  };

  // Handle confirming the selection
  const handleConfirm = () => {
    if (selectedOptionId) {
      const selectedOption = categoryOptions.find(
        (option) => option._id === selectedOptionId
      );
      if (selectedOption) {
        onSelect({
          ...selectedOption,
          categoryId: category._id,
          categoryName: category.name,
          categoryIcon: category.icon,
        });
      }
    }
  };

  return (
    <div>
      {/* Category header */}
      <div className="mb-6">
        <div className="flex items-center">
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
          <div>
            <h2 className="text-xl font-bold">{category.name}</h2>
            <p className="text-sm text-gray-600">{category.description}</p>
          </div>
        </div>
        <p className="text-lg font-medium mt-8">Select a service package:</p>
      </div>

      {/* Search bar */}
      <div className="mb-6 relative">
        <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          placeholder={`Search ${category.name} packages...`}
          value={searchKeyword}
          onChange={(e) => setSearchKeyword(e.target.value)}
          className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#008B4D]"
        />
      </div>

      {/* Packages list */}
      {filteredOptions.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
          {filteredOptions.map((option) => (
            <div
              key={option._id}
              className={`relative border ${
                selectedOptionId === option._id
                  ? "border-[#008B4D]"
                  : "border-gray-200"
              } 
                rounded-lg p-4 bg-white hover:bg-green-50 transition-all cursor-pointer
                ${
                  selectedOptionId === option._id ? "bg-green-50 shadow-md" : ""
                }`}
              onClick={() => handleSelect(option)}
            >
              <div className="space-y-4">
                <div className="flex justify-between flex-wrap gap-2 items-center">
                  <h3 className="font-semibold">{option.name}</h3>
                  <p className="bg-green-100 rounded-md py-1 px-2 w-fit font-medium text-[#008B4D]">
                    ₦{option.price.toLocaleString()}
                  </p>
                </div>
                <p className="text-sm text-gray-600">
                  {/* Placeholder for description */}
                  {option.name} service for {category.name.toLowerCase()} needs.
                </p>
              </div>

              {selectedOptionId === option._id && (
                <div className="size-4 rounded-full bg-[#008B4D] flex items-center justify-center absolute -top-1.5 -right-1.5">
                  <FaCheck className="text-white size-2" />
                </div>
              )}
            </div>
          ))}
        </div>
      ) : (
        <Empty
          title="No packages found"
          description={`No packages matching '${searchKeyword}' for ${category.name}`}
        />
      )}

      {/* Button */}
      <div className="mt-8 flex justify-end">
        <PrimaryButton
          onClick={handleConfirm}
          disabled={!selectedOptionId}
          width="w-fit"
        >
          Continue with Selected Package
        </PrimaryButton>
      </div>
    </div>
  );
}

export default ServicePackageSelector;
