"use client";

import { useState } from "react";
import Image from "next/image";
import { useSetAtom } from "jotai";
import { FaPen } from "react-icons/fa";
import { HiTrash } from "react-icons/hi2";
import { FaPlus, FaChevronRight } from "react-icons/fa6";

import { ServiceCategoryType, ServiceOption } from "@/api/types";
import { sidebarOptionAtom } from "@/store/uiAtoms";
import { ServiceCategoryForm } from "./serviceCategoryForm";
import SidebarOptions from "../../layouts/sidebarOptions";
import Empty from "../../Empty";
import { PrimaryButton } from "../../button/button";
import { ServiceOptionForm } from "./serviceOptionForm";
import useServiceQueries from "@/hooks/dashboardQueries/serviceQueries";
import LegacySpinner from "../../spinner";
import { notify } from "@/lib/utils";
import Modal from "@/components/modals/modal";

function ServiceCategoryManagement() {
  // State management
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] =
    useState<ServiceCategoryType | null>(null);
  const [selectedOption, setSelectedOption] = useState<ServiceOption | null>(
    null,
  );
  const [sidebarContent, setSidebarContent] = useState<React.ReactNode | null>(
    null,
  );
  const [sidebarTitle, setSidebarTitle] = useState<string>("");
  const [confirmDelete, setConfirmDelete] = useState<{
    show: boolean;
    id: string;
    name: string;
    type: "category" | "option";
    categoryId?: string;
  } | null>(null);

  const setOpenSidebar = useSetAtom(sidebarOptionAtom);

  // Get service queries hook
  const {
    allServiceCategories,
    deleteServiceCategory,
    deleteServiceOption,
    getServiceCategory,
  } = useServiceQueries();

  const { data: categories, isLoading, error } = allServiceCategories;

  // Handle toggling category expansion
  const toggleCategory = async (categoryId: string) => {
    if (expandedCategory === categoryId) {
      setExpandedCategory(null);
    } else {
      setExpandedCategory(categoryId);
    }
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
      />,
    );
    setSidebarTitle("Add New Service Category");
    setOpenSidebar(true);
  };

  // Handle editing a category
  const handleEditCategory = (category: ServiceCategoryType) => {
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
      />,
    );
    setSidebarTitle("Edit Service Category");
    setOpenSidebar(true);
  };

  // Handle adding a new option to a category
  const handleAddOption = (category: ServiceCategoryType) => {
    setSidebarContent(
      <ServiceOptionForm
        categoryId={category._id}
        categoryName={category.name}
        onClose={() => {
          setSidebarContent(null);
          setSidebarTitle("");
          setOpenSidebar(false);
        }}
      />,
    );
    setSidebarTitle(`Add Option to ${category.name}`);
    setOpenSidebar(true);
  };

  // Handle editing an option
  const handleEditOption = (
    option: ServiceOption,
    category: ServiceCategoryType,
  ) => {
    setSelectedOption(option);
    setSidebarContent(
      <ServiceOptionForm
        data={option}
        categoryId={category._id}
        categoryName={category.name}
        onClose={() => {
          setSelectedOption(null);
          setSidebarContent(null);
          setSidebarTitle("");
          setOpenSidebar(false);
        }}
      />,
    );
    setSidebarTitle(`Edit ${option.name}`);
    setOpenSidebar(true);
  };

  // Handle deleting a category
  const handleDeleteCategory = async (categoryId: string) => {
    try {
      await deleteServiceCategory.mutateAsync(categoryId);
      setConfirmDelete(null);
      notify("Category deleted successfully", { type: "success" });
    } catch (error) {
      console.error("Error deleting category:", error);
      notify("Failed to delete category", { type: "error" });
    }
  };

  // Handle deleting an option
  const handleDeleteOption = async (categoryId: string, optionId: string) => {
    try {
      await deleteServiceOption.mutateAsync({
        categoryId,
        optionId,
      });
      setConfirmDelete(null);
      notify("Option deleted successfully", { type: "success" });
    } catch (error) {
      console.error("Error deleting option:", error);
      notify("Failed to delete option", { type: "error" });
    }
  };

  if (isLoading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <LegacySpinner />
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4 text-center text-red-500">
        Error loading service categories. Please try again.
      </div>
    );
  }

  return (
    <div className="p-4">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-800">Service Categories</h2>
        <PrimaryButton size="sm" className="w-fit" onClick={handleAddCategory}>
          <div className="flex items-center gap-2">
            <FaPlus className="text-sm" />
            Add New Category
          </div>
        </PrimaryButton>
      </div>

      <div className="space-y-4">
        {!categories || categories.length === 0 ? (
          <Empty
            title="No categories found"
            description="Start by adding a new service category"
          />
        ) : (
          categories.map((category: ServiceCategoryType) => (
            <div
              key={category._id}
              className="overflow-hidden rounded-lg border border-gray-200"
            >
              <div
                className="flex cursor-pointer items-center justify-between bg-white p-4"
                onClick={() => toggleCategory(category._id)}
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-md bg-gray-100">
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
                    <h3 className="text-lg font-bold">{category.name}</h3>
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
                      className="rounded-full p-2 text-blue-600 hover:bg-blue-50"
                      title="Edit Category"
                    >
                      <FaPen size={14} />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setConfirmDelete({
                          show: true,
                          id: category._id,
                          name: category.name,
                          type: "category",
                        });
                      }}
                      className="rounded-full p-2 text-red-500 hover:bg-red-50"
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
                <div className="border-t border-gray-200 bg-gray-50">
                  <div className="flex items-center justify-between p-4">
                    <h4 className="text-sm font-medium text-gray-600">
                      Service Options
                    </h4>
                    <button
                      onClick={() => handleAddOption(category)}
                      className="flex items-center gap-1 rounded p-2 text-sm text-primary hover:bg-green-50"
                    >
                      <FaPlus size={12} />
                      <span>Add Option</span>
                    </button>
                  </div>

                  {category.options?.length > 0 ? (
                    <div className="divide-y divide-gray-100">
                      {category.options.map((option) => (
                        <div
                          key={option._id}
                          className="flex items-center justify-between p-4 hover:bg-gray-100"
                        >
                          <div>
                            <p className="font-medium">{option.name}</p>
                            <p className="text-sm text-gray-600">
                              ₦{option.price.toLocaleString()}
                            </p>
                          </div>
                          <div className="flex space-x-2">
                            <button
                              onClick={() => handleEditOption(option, category)}
                              className="rounded-full p-2 text-blue-600 hover:bg-blue-50"
                              title="Edit Option"
                            >
                              <FaPen size={14} />
                            </button>
                            <button
                              onClick={() => {
                                setConfirmDelete({
                                  show: true,
                                  id: option._id || "",
                                  name: option.name,
                                  type: "option",
                                  categoryId: category._id,
                                });
                              }}
                              className="rounded-full p-2 text-red-500 hover:bg-red-50"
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

      {/* Confirmation Modal */}
      <Modal
        isOpen={!!confirmDelete?.show}
        onClose={() => setConfirmDelete(null)}
      >
        <div className="p-6">
          <h3 className="mb-4 text-lg font-medium text-gray-900">
            Confirm Delete
          </h3>
          <p className="mb-5">
            Are you sure you want to delete the {confirmDelete?.type}{" "}
            <strong>"{confirmDelete?.name}"</strong>? This action cannot be
            undone.
          </p>
          <div className="flex justify-end gap-4">
            <PrimaryButton
              variant="transparent"
              onClick={() => setConfirmDelete(null)}
            >
              Cancel
            </PrimaryButton>
            <PrimaryButton
              variant="red"
              onClick={() => {
                if (confirmDelete) {
                  if (confirmDelete.type === "category") {
                    handleDeleteCategory(confirmDelete.id);
                  } else if (
                    confirmDelete.type === "option" &&
                    confirmDelete.categoryId
                  ) {
                    handleDeleteOption(
                      confirmDelete.categoryId,
                      confirmDelete.id,
                    );
                  }
                }
              }}
            >
              Delete
            </PrimaryButton>
          </div>
        </div>
      </Modal>
    </div>
  );
}

export default ServiceCategoryManagement;
