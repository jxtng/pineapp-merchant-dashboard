"use client";

import { useState } from "react";
import Image from "next/image";
import { useSetAtom } from "jotai";
import { FaPen } from "react-icons/fa";
import { HiTrash } from "react-icons/hi2";
import { FaPlus } from "react-icons/fa6";

import { ServiceCategoryType, ServiceOption } from "@/src/api/types";
import { sidebarOptionAtom } from "@/src/store/uiAtoms";
import SidebarOptions from "../../layouts/sidebarOptions";
import Empty from "../../Empty";
import { PrimaryButton } from "../../button/button";
import useServiceQueries from "@/src/hooks/dashboardQueries/serviceQueries";
import Spinner from "../../spinner";
import { notify } from "@/src/utils/function";
import Modal from "@/src/components/modals/modal";
import { ServiceCategoryForm } from "../serviceRequests/serviceCategoryForm";

function ServiceCategoryManagement() {
  // State management
  const [selectedCategory, setSelectedCategory] =
    useState<ServiceCategoryType | null>(null);
  const [sidebarContent, setSidebarContent] = useState<React.ReactNode | null>(
    null
  );
  const [sidebarTitle, setSidebarTitle] = useState<string>("");
  const [confirmDelete, setConfirmDelete] = useState<{
    show: boolean;
    id: string;
    name: string;
    type: "category";
  } | null>(null);

  const setOpenSidebar = useSetAtom(sidebarOptionAtom);

  // Get service queries hook
  const { allServiceCategories, deleteServiceCategory } = useServiceQueries();

  const { data: categories, isLoading, error } = allServiceCategories;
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
      />
    );
    setSidebarTitle("Edit Service Category");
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

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <Spinner />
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
      <div className="flex justify-between items-center mb-6">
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
              className="border border-gray-200 rounded-lg overflow-hidden"
            >
              <div className="bg-white p-4 flex justify-between items-center">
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
                    {category.options && category.options.length > 0 && (
                      <p className="text-xs text-gray-500 mt-1">
                        {category.options.length} option
                        {category.options.length !== 1 ? "s" : ""} available
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleEditCategory(category)}
                      className="p-2 text-blue-600 hover:bg-blue-50 rounded-full"
                      title="Edit Category"
                    >
                      <FaPen size={14} />
                    </button>
                    <button
                      onClick={() => {
                        setConfirmDelete({
                          show: true,
                          id: category._id,
                          name: category.name,
                          type: "category",
                        });
                      }}
                      className="p-2 text-red-500 hover:bg-red-50 rounded-full"
                      title="Delete Category"
                    >
                      <HiTrash size={16} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>{" "}
      {/* Sidebar for forms */}
      <SidebarOptions
        title={sidebarTitle}
        onClose={() => {
          setSelectedCategory(null);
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
          <h3 className="text-lg font-medium text-gray-900 mb-4">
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
            </PrimaryButton>{" "}
            <PrimaryButton
              variant="red"
              onClick={() => {
                if (confirmDelete && confirmDelete.type === "category") {
                  handleDeleteCategory(confirmDelete.id);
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
