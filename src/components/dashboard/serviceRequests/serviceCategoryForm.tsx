import { useState, useEffect } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { FaPlus, FaPen, FaTrash } from "react-icons/fa";
import { ServiceOption } from "@/src/api/types";
import { PrimaryInput } from "../../inputs/input";
import { PrimaryButton } from "../../button/button";
import ImageUploader from "../../imageUpload/imageUpload";
import uploadImageIcon from "@/src/assets/dashboardIcons/uploadImageIcon.svg";
import Spinner from "@/src/components/spinner";
import useServiceQueries from "@/src/hooks/dashboardQueries/serviceQueries";

interface ServiceCategoryFormProps {
  data?: any;
  onClose: () => void;
}

export const ServiceCategoryForm: React.FC<ServiceCategoryFormProps> = ({
  data,
  onClose,
}) => {
  const [base64Image, setBase64Image] = useState<string | null>(
    data?.icon || null
  );
  const [currentOptions, setCurrentOptions] = useState<ServiceOption[]>(
    Array.isArray(data?.options) ? data.options : []
  );
  const [newOption, setNewOption] = useState({ name: "", price: "" });
  const [editingOptionIndex, setEditingOptionIndex] = useState<number | null>(
    null
  );
  const { createServiceCategory, updateServiceCategory } = useServiceQueries();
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
          // Update existing category - only send required fields
          await updateServiceCategory.mutateAsync({
            categoryId: data._id,
            name: values.name,
            description: values.description,
            icon: base64Image,
          });
        } else {
          // Create new category - always include options array
          await createServiceCategory.mutateAsync({
            name: values.name,
            description: values.description,
            icon: base64Image,
            options: currentOptions,
          });
        }
        onClose();
      } catch (error) {
        console.error("Error saving service category:", error);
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
        updatedOptions[editingOptionIndex] = {
          ...updatedOptions[editingOptionIndex],
          name: newOption.name,
          price,
        };

        setCurrentOptions(updatedOptions);
        setNewOption({ name: "", price: "" });
        setEditingOptionIndex(null);
      }
    }
  };

  // Delete an option
  const handleDeleteOption = (index: number) => {
    if (window.confirm("Are you sure you want to delete this option?")) {
      const updatedOptions = currentOptions.filter((_, i) => i !== index);
      setCurrentOptions(updatedOptions);
    }
  };

  // Cancel editing
  const handleCancelEdit = () => {
    setNewOption({ name: "", price: "" });
    setEditingOptionIndex(null);
  };

  return (
    <form onSubmit={formik.handleSubmit} className="flex flex-col gap-5 p-3">
      <div className="flex justify-center mb-4 relative">
        <ImageUploader
          apiImage={base64Image || undefined}
          onBase64Change={(image) => setBase64Image(image)}
          placeholderText="Upload Category Icon *"
          width={150}
          height={150}
          defaultIcon={uploadImageIcon}
        />
        {formik.touched.icon && formik.errors.icon && (
          <div className="text-red-500 text-sm absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-6">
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

      {/* Only show service options section when creating a new category */}
      {!isEditMode && (
        <div className="mt-6">
          <h3 className="text-lg font-semibold mb-3">Service Options</h3>

          <div className="space-y-4">
            {/* Option list */}
            {currentOptions.length > 0 ? (
              <div className="border rounded-md overflow-hidden">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Option Name
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Price
                      </th>
                      <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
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
                        <td className="px-4 py-3 whitespace-nowrap text-right space-x-2">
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
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="text-center py-4 bg-gray-50 rounded-md">
                <p className="text-gray-500">No options added yet</p>
              </div>
            )}

            {/* Add/Edit option form */}
            <div className="flex items-end flex-col gap-2.5 mt-4 p-4 border rounded-md bg-gray-50">
              <div className="flex items-center gap-2 w-full">
                <div className="flex-1">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Option Name
                  </label>
                  <input
                    type="text"
                    value={newOption.name}
                    onChange={(e) =>
                      setNewOption({ ...newOption, name: e.target.value })
                    }
                    className="w-full p-2 border border-gray-300 rounded-md"
                    placeholder="e.g. Deep Cleaning"
                  />
                </div>
                <div className="flex-1">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Price (₦)
                  </label>
                  <input
                    type="number"
                    value={newOption.price}
                    onChange={(e) =>
                      setNewOption({ ...newOption, price: e.target.value })
                    }
                    className="w-full p-2 border border-gray-300 rounded-md"
                    placeholder="e.g. 15000"
                  />
                </div>
              </div>

              <div className="flex gap-2 mt-2">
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
                    className="py-2 px-4 !text-sm"
                    variant="transparent"
                  >
                    <FaPlus className="size-3" /> Add Option
                  </PrimaryButton>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Information notice when editing */}
      {isEditMode && (
        <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-md">
          <p className="text-blue-700 text-sm">
            <b>Note:</b> Service options can be managed from the category detail
            view after saving this category. Click on the category to expand it
            and manage its options.
          </p>
        </div>
      )}

      <div className="flex justify-end gap-4 mt-6">
        <PrimaryButton type="button" variant="transparent" onClick={onClose}>
          Cancel
        </PrimaryButton>
        <PrimaryButton type="submit" disabled={isSubmitting || !formik.isValid}>
          {isSubmitting ? (
            <>
              <Spinner size="size-4" /> Saving...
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
