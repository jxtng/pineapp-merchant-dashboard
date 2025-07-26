import { useState, useEffect } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { FaPlus, FaPen, FaTrash } from "react-icons/fa";
import { ServiceOption } from "@/api/types";
import { PrimaryInput } from "../../inputs/input";
import { PrimaryButton } from "../../button/button";
import ImageUploader from "../../imageUpload/imageUpload";
import uploadImageIcon from "@/assets/dashboardIcons/uploadImageIcon.svg";
import LegacySpinner from "@/components/spinner";
import useServiceQueries from "@/hooks/dashboardQueries/serviceQueries";
import { notify } from "@/lib/utils";

interface ServiceCategoryFormProps {
  data?: any;
  onClose: () => void;
}

export const ServiceCategoryForm: React.FC<ServiceCategoryFormProps> = ({
  data,
  onClose,
}) => {
  const [base64Image, setBase64Image] = useState<string | null>(
    data?.icon || null,
  );
  const [currentOptions, setCurrentOptions] = useState<ServiceOption[]>(
    Array.isArray(data?.options) ? data.options : [],
  );
  const [newOption, setNewOption] = useState({ name: "", price: "" });
  const [editingOptionIndex, setEditingOptionIndex] = useState<number | null>(
    null,
  );
  const [optionsToAdd, setOptionsToAdd] = useState<ServiceOption[]>([]);
  const [optionsToUpdate, setOptionsToUpdate] = useState<ServiceOption[]>([]);
  const [optionsToDelete, setOptionsToDelete] = useState<string[]>([]);
  const {
    createServiceCategory,
    updateServiceCategory,
    addServiceOption,
    updateServiceOption,
    deleteServiceOption,
  } = useServiceQueries();
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Check if we're editing an existing category
  const isEditMode = !!data?._id;

  const validationSchema = Yup.object({
    name: Yup.string().required("Category name is required"),
    description: Yup.string().required("Description is required"),
    icon: Yup.string().nullable().required("Category icon is required"),
  });

  const formik = useFormik({
    initialValues: {
      name: data?.name || "",
      description: data?.description || "",
      icon: data?.icon || null,
    },
    validationSchema,
    onSubmit: async (values) => {
      if (!base64Image) {
        formik.setFieldError("icon", "Category icon is required");
        return;
      }

      setIsSubmitting(true);
      try {
        if (isEditMode) {
          // Update existing category and handle option changes in parallel
          const promises = [];

          // Update category details
          promises.push(
            updateServiceCategory.mutateAsync({
              categoryId: data._id,
              name: values.name,
              description: values.description,
              icon: base64Image,
            }),
          );

          // Handle option deletions
          if (optionsToDelete.length > 0) {
            optionsToDelete.forEach((optionId) => {
              promises.push(
                deleteServiceOption.mutateAsync({
                  categoryId: data._id,
                  optionId,
                }),
              );
            });
          }

          // Handle option updates
          if (optionsToUpdate.length > 0) {
            optionsToUpdate.forEach((option) => {
              if (option._id) {
                promises.push(
                  updateServiceOption.mutateAsync({
                    categoryId: data._id,
                    optionId: option._id,
                    name: option.name,
                    price: option.price,
                  }),
                );
              }
            });
          }

          // Handle new option additions
          if (optionsToAdd.length > 0) {
            optionsToAdd.forEach((option) => {
              promises.push(
                addServiceOption.mutateAsync({
                  categoryId: data._id,
                  option: {
                    name: option.name,
                    price: option.price,
                  },
                }),
              );
            });
          }

          // Execute all operations in parallel
          await Promise.all(promises);
          notify("Category and options updated successfully!", {
            type: "success",
          });
        } else {
          // Create new category - always include options array
          await createServiceCategory.mutateAsync({
            name: values.name,
            description: values.description,
            icon: base64Image,
            options: currentOptions,
          });
          notify("Category created successfully!", {
            type: "success",
          });
        }
        onClose();
      } catch (error) {
        console.error("Error saving service category:", error);
        notify("Failed to save category. Please try again.", { type: "error" });
      } finally {
        setIsSubmitting(false);
      }
    },
  });

  useEffect(() => {
    // Update formik value when base64Image changes
    formik.setFieldValue("icon", base64Image);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [base64Image]);
  // Add a new option to the category
  const handleAddOption = () => {
    if (newOption.name && newOption.price) {
      const price = parseFloat(newOption.price);
      if (!isNaN(price) && price > 0) {
        const option: ServiceOption = {
          name: newOption.name,
          price: price,
        };

        setCurrentOptions([...currentOptions, option]);

        // Track for API calls in edit mode
        if (isEditMode) {
          setOptionsToAdd([...optionsToAdd, option]);
        }

        setNewOption({ name: "", price: "" });
      }
    }
  };

  // Start editing an option
  const handleEditOption = (index: number) => {
    const option = currentOptions[index];
    setNewOption({
      name: option.name,
      price: option.price.toString(),
    });
    setEditingOptionIndex(index);
  };
  // Save edited option
  const handleSaveEditedOption = () => {
    if (editingOptionIndex !== null && newOption.name && newOption.price) {
      const price = parseFloat(newOption.price);
      if (!isNaN(price) && price > 0) {
        const updatedOptions = [...currentOptions];
        const originalOption = updatedOptions[editingOptionIndex];

        updatedOptions[editingOptionIndex] = {
          ...updatedOptions[editingOptionIndex],
          name: newOption.name,
          price,
        };

        setCurrentOptions(updatedOptions);

        // Track for API calls in edit mode
        if (isEditMode && originalOption._id) {
          const updatedOption = {
            ...originalOption,
            name: newOption.name,
            price,
          };

          // Check if this option was already in the update list
          const existingUpdateIndex = optionsToUpdate.findIndex(
            (opt) => opt._id === originalOption._id,
          );
          if (existingUpdateIndex >= 0) {
            const newUpdates = [...optionsToUpdate];
            newUpdates[existingUpdateIndex] = updatedOption;
            setOptionsToUpdate(newUpdates);
          } else {
            setOptionsToUpdate([...optionsToUpdate, updatedOption]);
          }
        }

        setNewOption({ name: "", price: "" });
        setEditingOptionIndex(null);
      }
    }
  };
  // Delete an option
  const handleDeleteOption = (index: number) => {
    if (window.confirm("Are you sure you want to delete this option?")) {
      const optionToDelete = currentOptions[index];
      const updatedOptions = currentOptions.filter((_, i) => i !== index);
      setCurrentOptions(updatedOptions);

      // Track for API calls in edit mode
      if (isEditMode && optionToDelete._id) {
        setOptionsToDelete([...optionsToDelete, optionToDelete._id]);

        // Remove from update list if it was there
        setOptionsToUpdate(
          optionsToUpdate.filter((opt) => opt._id !== optionToDelete._id),
        );
      } else if (isEditMode) {
        // If it's a new option being deleted, remove from add list
        setOptionsToAdd(
          optionsToAdd.filter(
            (opt) =>
              !(
                opt.name === optionToDelete.name &&
                opt.price === optionToDelete.price
              ),
          ),
        );
      }
    }
  };

  // Cancel editing
  const handleCancelEdit = () => {
    setNewOption({ name: "", price: "" });
    setEditingOptionIndex(null);
  };

  return (
    <form onSubmit={formik.handleSubmit} className="flex flex-col gap-5 p-3">
      <div className="relative mb-4 flex justify-center">
        <ImageUploader
          apiImage={base64Image || undefined}
          onBase64Change={(image) => setBase64Image(image)}
          placeholderText="Upload Category Icon *"
          width={150}
          height={150}
          defaultIcon={uploadImageIcon}
        />
        {formik.touched.icon && formik.errors.icon && (
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-6 transform text-sm text-red-500">
            {formik.errors.icon as string}
          </div>
        )}
      </div>

      <PrimaryInput
        name="name"
        placeholder="e.g. Cleaning Services"
        label="Category Name *"
        value={formik.values.name}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        error={
          formik.touched.name && formik.errors.name
            ? (formik.errors.name as string)
            : undefined
        }
      />

      <PrimaryInput
        name="description"
        type="textarea"
        placeholder="Brief description of this service category"
        label="Category Description *"
        value={formik.values.description}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        error={
          formik.touched.description && formik.errors.description
            ? (formik.errors.description as string)
            : undefined
        }
      />

      {/* Service Options Section - Show for both new and edit mode */}
      <div className="mt-6">
        <h3 className="mb-3 text-lg font-semibold">Service Options</h3>

        <div className="space-y-4">
          {/* Option list */}
          {currentOptions.length > 0 ? (
            <div className="overflow-hidden rounded-md border">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium tracking-wider text-gray-500 uppercase">
                      Option Name
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium tracking-wider text-gray-500 uppercase">
                      Price
                    </th>
                    <th className="px-4 py-3 text-right text-xs font-medium tracking-wider text-gray-500 uppercase">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 bg-white">
                  {currentOptions.map((option, index) => (
                    <tr
                      key={option._id || index}
                      className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}
                    >
                      <td className="px-4 py-3 whitespace-nowrap">
                        {option.name}
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        ₦{option.price.toLocaleString()}
                      </td>
                      <td className="space-x-2 px-4 py-3 text-right whitespace-nowrap">
                        <button
                          type="button"
                          title="Edit option"
                          onClick={() => handleEditOption(index)}
                          className="text-blue-600 hover:text-blue-800"
                        >
                          <FaPen size={16} />
                        </button>
                        <button
                          type="button"
                          title="Delete option"
                          onClick={() => handleDeleteOption(index)}
                          className="text-red-600 hover:text-red-800"
                        >
                          <FaTrash size={16} />
                        </button>
                      </td>
                    </tr>
                  ))}{" "}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="rounded-md bg-gray-50 py-4 text-center">
              <p className="text-gray-500">No options added yet</p>
            </div>
          )}

          {/* Add/Edit option form */}
          <div className="mt-4 flex flex-col items-end gap-2.5 rounded-md border bg-gray-50 p-4">
            <div className="flex w-full items-center gap-2">
              <div className="flex-1">
                <label className="mb-1 block text-sm font-medium text-gray-700">
                  Option Name
                </label>
                <input
                  type="text"
                  value={newOption.name}
                  onChange={(e) =>
                    setNewOption({ ...newOption, name: e.target.value })
                  }
                  className="w-full rounded-md border border-gray-300 p-2"
                  placeholder="e.g. Deep Cleaning"
                />
              </div>
              <div className="flex-1">
                <label className="mb-1 block text-sm font-medium text-gray-700">
                  Price (₦)
                </label>
                <input
                  type="number"
                  value={newOption.price}
                  onChange={(e) =>
                    setNewOption({ ...newOption, price: e.target.value })
                  }
                  className="w-full rounded-md border border-gray-300 p-2"
                  placeholder="e.g. 15000"
                />
              </div>
            </div>
            <div className="mt-2 flex gap-2">
              {editingOptionIndex !== null ? (
                <>
                  <PrimaryButton
                    type="button"
                    size="sm"
                    onClick={handleSaveEditedOption}
                  >
                    Update
                  </PrimaryButton>
                  <PrimaryButton
                    type="button"
                    size="sm"
                    variant="transparent"
                    onClick={handleCancelEdit}
                  >
                    Cancel
                  </PrimaryButton>
                </>
              ) : (
                <PrimaryButton
                  type="button"
                  size="sm"
                  onClick={handleAddOption}
                  className="px-4 py-2 text-sm!"
                  variant="transparent"
                >
                  <FaPlus className="size-3" /> Save Option
                </PrimaryButton>
              )}
            </div>{" "}
          </div>
        </div>
      </div>

      <div className="mt-6 flex justify-end gap-4">
        <PrimaryButton type="button" variant="transparent" onClick={onClose}>
          Cancel
        </PrimaryButton>
        <PrimaryButton type="submit" disabled={isSubmitting || !formik.isValid}>
          {isSubmitting ? (
            <>
              <LegacySpinner size="size-4" /> Saving...
            </>
          ) : data?._id ? (
            "Update Category"
          ) : (
            "Save Category"
          )}
        </PrimaryButton>
      </div>
    </form>
  );
};
