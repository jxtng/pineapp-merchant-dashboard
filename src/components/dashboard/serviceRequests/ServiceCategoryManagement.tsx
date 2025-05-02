"use client";

import { useState } from "react";
import Image from "next/image";
import { useSetAtom } from "jotai";
import { FaPen } from "react-icons/fa";
import { HiTrash } from "react-icons/hi2";
import { FaPlus, FaChevronRight } from "react-icons/fa6";

import {
  serviceCategories,
  serviceOptions,
  ServiceCategory,
  ServiceOption,
} from "@/src/mocks/serviceRequestsMock";
import { sidebarOptionAtom } from "@/src/store/uiAtoms";
import { ServiceCategoryForm } from "./serviceCategoryForm";
import SidebarOptions from "../../layouts/sidebarOptions";
import Empty from "../../Empty";
import { PrimaryButton } from "../../button/button";
import { ServiceOptionForm } from "./serviceOptionForm";

function ServiceCategoryManagement() {
  // State management
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] =
    useState<ServiceCategory | null>(null);
  const [selectedOption, setSelectedOption] = useState<ServiceOption | null>(
    null
  );
  const [sidebarContent, setSidebarContent] = useState<React.ReactNode | null>(
    null
  );
  const [sidebarTitle, setSidebarTitle] = useState<string>("");
  const setOpenSidebar = useSetAtom(sidebarOptionAtom);

  // Handle toggling category expansion
  const toggleCategory = (categoryId: string) => {
    setExpandedCategory(expandedCategory === categoryId ? null : categoryId);
  };

  // Handle adding a new category
  const handleAddCategory = () => {
    setSidebarContent(
      <ServiceCategoryForm
        onClose={() => {
          setSidebarContent(null);
          setSidebarTitle("");
          setOpenSidebar(false);
        }}
      />
    );
    setSidebarTitle("Add New Service Category");
    setOpenSidebar(true);
  };

  // Handle editing a category
  const handleEditCategory = (category: ServiceCategory) => {
    setSelectedCategory(category);
    setSidebarContent(
      <ServiceCategoryForm
        data={category}
        onClose={() => {
          setSelectedCategory(null);
          setSidebarContent(null);
          setSidebarTitle("");
          setOpenSidebar(false);
        }}
      />
    );
    setSidebarTitle("Edit Service Category");
    setOpenSidebar(true);
  };

  // Handle adding a new option to a category
  const handleAddOption = (category: ServiceCategory) => {
    setSidebarContent(
      <ServiceOptionForm
        categoryId={category._id}
        categoryName={category.name}
        onClose={() => {
          setSidebarContent(null);
          setSidebarTitle("");
          setOpenSidebar(false);
        }}
      />
    );
    setSidebarTitle(`Add Option to ${category.name}`);
    setOpenSidebar(true);
  };

  // Handle editing an option
  const handleEditOption = (option: ServiceOption, categoryName: string) => {
    setSelectedOption(option);
    setSidebarContent(
      <ServiceOptionForm
        data={option}
        categoryName={categoryName}
        onClose={() => {
          setSelectedOption(null);
          setSidebarContent(null);
          setSidebarTitle("");
          setOpenSidebar(false);
        }}
      />
    );
    setSidebarTitle(`Edit ${option.name}`);
    setOpenSidebar(true);
  };

  return (
    <div className="p-4">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Service Categories</h2>
        <PrimaryButton size="sm" width="w-fit" onClick={handleAddCategory}>
          <div className="flex items-center gap-2">
            <FaPlus className="text-sm" />
            Add New Category
          </div>
        </PrimaryButton>
      </div>

      <div className="space-y-4">
        {serviceCategories.length === 0 ? (
          <Empty
            title="No categories found"
            description="Start by adding a new service category"
          />
        ) : (
          serviceCategories.map((category) => (
            <div
              key={category._id}
              className="border border-gray-200 rounded-lg overflow-hidden"
            >
              <div
                className="bg-white p-4 flex justify-between items-center cursor-pointer"
                onClick={() => toggleCategory(category._id)}
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-md bg-gray-100 flex justify-center items-center overflow-hidden">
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
                    <h3 className="font-bold text-lg">{category.name}</h3>
                    <p className="text-sm text-gray-600">
                      {category.description}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex space-x-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleEditCategory(category);
                      }}
                      className="p-2 text-blue-600 hover:bg-blue-50 rounded-full"
                      title="Edit Category"
                    >
                      <FaPen size={14} />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        // In a real app, this would delete the category
                        alert(`Delete category: ${category.name}`);
                      }}
                      className="p-2 text-red-500 hover:bg-red-50 rounded-full"
                      title="Delete Category"
                    >
                      <HiTrash size={16} />
                    </button>
                  </div>

                  <FaChevronRight
                    className={`text-gray-400 transition-transform duration-200 ${
                      expandedCategory === category._id ? "rotate-90" : ""
                    }`}
                  />
                </div>
              </div>

              {/* Service Options List */}
              {expandedCategory === category._id && (
                <div className="bg-gray-50 border-t border-gray-200">
                  <div className="p-4 flex justify-between items-center">
                    <h4 className="font-medium text-sm text-gray-600">
                      Service Options
                    </h4>
                    <button
                      onClick={() => handleAddOption(category)}
                      className="p-2 text-[#008B4D] hover:bg-green-50 rounded flex items-center gap-1 text-sm"
                    >
                      <FaPlus size={12} />
                      <span>Add Option</span>
                    </button>
                  </div>

                  {serviceOptions[category._id]?.length > 0 ? (
                    <div className="divide-y divide-gray-100">
                      {serviceOptions[category._id].map((option) => (
                        <div
                          key={option._id}
                          className="p-4 flex justify-between items-center hover:bg-gray-100"
                        >
                          <div>
                            <p className="font-medium">{option.name}</p>
                            <p className="text-sm text-gray-600">
                              ₦{option.price.toLocaleString()}
                            </p>
                          </div>
                          <div className="flex space-x-2">
                            <button
                              onClick={() =>
                                handleEditOption(option, category.name)
                              }
                              className="p-2 text-blue-600 hover:bg-blue-50 rounded-full"
                              title="Edit Option"
                            >
                              <FaPen size={14} />
                            </button>
                            <button
                              onClick={() => {
                                // In a real app, this would delete the option
                                alert(`Delete option: ${option.name}`);
                              }}
                              className="p-2 text-red-500 hover:bg-red-50 rounded-full"
                              title="Delete Option"
                            >
                              <HiTrash size={16} />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="p-6 text-center">
                      <p className="text-gray-500">
                        No options found for this category
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
          ))
        )}
      </div>

      {/* Sidebar for forms */}
      <SidebarOptions
        title={sidebarTitle}
        onClose={() => {
          setSelectedCategory(null);
          setSelectedOption(null);
          setSidebarContent(null);
          setSidebarTitle("");
        }}
      >
        {sidebarContent}
      </SidebarOptions>
    </div>
  );
}

export default ServiceCategoryManagement;
