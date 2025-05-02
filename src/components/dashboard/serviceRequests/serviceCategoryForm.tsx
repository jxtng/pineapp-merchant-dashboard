import { useState, useEffect } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { FaPlus, FaPen, FaTrash } from "react-icons/fa";
import {
  serviceCategories,
  serviceOptions,
  ServiceOption,
} from "@/src/mocks/serviceRequestsMock";
import { PrimaryInput } from "../../inputs/input";
import { PrimaryButton } from "../../button/button";
import ImageUploader from "../../imageUpload/imageUpload";
import uploadImageIcon from "@/src/assets/dashboardIcons/uploadImageIcon.svg";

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
  const [currentOptions, setCurrentOptions] = useState<ServiceOption[]>([]);
  const [newOption, setNewOption] = useState({ name: "", price: "" });
  const [editingOptionIndex, setEditingOptionIndex] = useState<number | null>(
    null
  );

  useEffect(() => {
    if (data && data._id) {
      // Load options for this category
      const options =
        serviceOptions[data._id as keyof typeof serviceOptions] || [];
      setCurrentOptions(options);
    }
  }, [data]);

  const validationSchema = Yup.object({
    name: Yup.string().required("Category name is required"),
    description: Yup.string().required("Description is required"),
  });

  const formik = useFormik({
    initialValues: {
      name: data?.name || "",
      description: data?.description || "",
    },
    validationSchema,
    onSubmit: (values) => {
      // In a real app, we would save the category and its options
      console.log("Submitting category:", {
        ...values,
        icon: base64Image,
        options: currentOptions,
      });
      alert("Service category saved successfully!");
      onClose();
    },
  });

  // Add a new option to the category
  const handleAddOption = () => {
    if (newOption.name && newOption.price) {
      const price = parseFloat(newOption.price);
      if (!isNaN(price) && price > 0) {
        const option: ServiceOption = {
          _id: `temp_${Date.now()}`,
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
      <div className="flex justify-center mb-4">
        <ImageUploader
          apiImage={base64Image || undefined}
          onBase64Change={(image) => setBase64Image(image)}
          placeholderText="Upload Category Icon"
          width={150}
          height={150}
          defaultIcon={uploadImageIcon}
        />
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
                      key={option._id}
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
            <div className="flex items-center gap-2">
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

            <div className="flex gap-2">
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

      <div className="flex justify-end gap-4 mt-6">
        <PrimaryButton type="button" variant="transparent" onClick={onClose}>
          Cancel
        </PrimaryButton>
        <PrimaryButton type="submit">Save Category</PrimaryButton>
      </div>
    </form>
  );
};
