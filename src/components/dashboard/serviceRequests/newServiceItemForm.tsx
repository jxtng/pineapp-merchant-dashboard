import { useState, useEffect } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import {
  serviceCategories,
  serviceOptions,
  ServiceOption,
} from "@/src/mocks/serviceRequestsMock";
import { PrimaryInput } from "../../inputs/input";
import { PrimaryButton } from "../../button/button";
import Select from "../../select/select";
import ImageUploader from "../../imageUpload/imageUpload";
import Toggle from "../../toggle/toggle";
import uploadImageIcon from "@/src/assets/dashboardIcons/uploadImageIcon.svg";

interface NewServiceItemFormProps {
  data?: any;
  onClose: () => void;
}

export const NewServiceItemForm: React.FC<NewServiceItemFormProps> = ({
  data,
  onClose,
}) => {
  const [base64Image, setBase64Image] = useState<string | null>(
    data?.image || null
  );
  const [selectedCategory, setSelectedCategory] = useState<string>(
    data?.categoryId || ""
  );
  const [availableOptions, setAvailableOptions] = useState<
    Array<{ label: string; value: string }>
  >([]);

  // Update available options when category changes
  useEffect(() => {
    if (selectedCategory) {
      const options =
        serviceOptions[selectedCategory as keyof typeof serviceOptions] || [];
      setAvailableOptions(
        options.map((option: ServiceOption) => ({
          label: option.name,
          value: option._id,
        }))
      );
    } else {
      setAvailableOptions([]);
    }
  }, [selectedCategory]);

  const validationSchema = Yup.object({
    serviceId: Yup.string().required("Service ID is required"),
    categoryId: Yup.string().required("Service category is required"),
    optionId: Yup.string().required("Service option is required"),
    description: Yup.string().required("Description is required"),
    price: Yup.number()
      .required("Price is required")
      .positive("Price must be positive"),
    estimatedDelivery: Yup.string().required(
      "Estimated delivery time is required"
    ),
  });

  const formik = useFormik({
    initialValues: {
      serviceId: data?.serviceId || "",
      categoryId: data?.categoryId || "",
      optionId: data?.optionId || "",
      description: data?.description || "",
      price: data?.price || "",
      estimatedDelivery: data?.estimatedDelivery || "",
      availability: data?.availability !== undefined ? data.availability : true,
    },
    validationSchema,
    onSubmit: (values) => {
      // In a real app, we would save the service item
      console.log("Submitting service item:", {
        ...values,
        image: base64Image,
      });
      alert("Service item saved successfully!");
      onClose();
    },
  });

  const handleCategoryChange = (option: { label: string; value: string }) => {
    formik.setFieldValue("categoryId", option.value);
    formik.setFieldValue("optionId", ""); // Reset option when category changes
    setSelectedCategory(option.value);
  };

  return (
    <form onSubmit={formik.handleSubmit} className="flex flex-col gap-5 p-3">
      <div className="flex justify-center mb-4">
        <ImageUploader
          apiImage={base64Image || undefined}
          onBase64Change={(image) => setBase64Image(image)}
          placeholderText="Upload Service Image"
          width={150}
          height={150}
          defaultIcon={uploadImageIcon}
        />
      </div>

      <Select
        options={serviceCategories.map((category) => ({
          label: category.name,
          value: category._id,
        }))}
        onSelect={handleCategoryChange}
        variant="coloured"
        value={formik.values.categoryId}
        label="Service Category *"
        placeholder="Select service category"
        name="categoryId"
        error={
          formik.touched.categoryId && formik.errors.categoryId
            ? (formik.errors.categoryId as string)
            : undefined
        }
      />

      <Select
        options={availableOptions}
        onSelect={(option: { label: string; value: string }) => {
          formik.setFieldValue("optionId", option.value);
        }}
        variant="coloured"
        value={formik.values.optionId}
        label="Service Option *"
        placeholder="Select service option (service category first)"
        name="optionId"
        disabled={!formik.values.categoryId}
        error={
          formik.touched.optionId && formik.errors.optionId
            ? (formik.errors.optionId as string)
            : undefined
        }
      />

      <PrimaryInput
        name="serviceId"
        placeholder="e.g. SRV00001"
        label="Service ID *"
        value={formik.values.serviceId}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        error={
          formik.touched.serviceId && formik.errors.serviceId
            ? (formik.errors.serviceId as string)
            : undefined
        }
      />

      <PrimaryInput
        name="description"
        type="textarea"
        placeholder="Brief description of the service"
        label="Service Description *"
        value={formik.values.description}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        error={
          formik.touched.description && formik.errors.description
            ? (formik.errors.description as string)
            : undefined
        }
      />

      <PrimaryInput
        name="price"
        type="number"
        placeholder="e.g. 10000"
        label="Price Per Service *"
        value={formik.values.price}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        error={
          formik.touched.price && formik.errors.price
            ? (formik.errors.price as string)
            : undefined
        }
      />

      <PrimaryInput
        name="estimatedDelivery"
        placeholder="e.g. 2 hours, 1 day"
        label="Estimated Delivery Time *"
        value={formik.values.estimatedDelivery}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        error={
          formik.touched.estimatedDelivery && formik.errors.estimatedDelivery
            ? (formik.errors.estimatedDelivery as string)
            : undefined
        }
      />

      <div className="flex items-center gap-3">
        <span>Availability:</span>
        <Toggle
          onChange={() =>
            formik.setFieldValue("availability", !formik.values.availability)
          }
          checked={formik.values.availability}
        />
      </div>

      <div className="flex justify-end gap-4 mt-6">
        <PrimaryButton type="button" variant="transparent" onClick={onClose}>
          Cancel
        </PrimaryButton>
        <PrimaryButton type="submit">Save</PrimaryButton>
      </div>
    </form>
  );
};
