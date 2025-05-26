import { useState, useEffect } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { PrimaryInput } from "../../inputs/input";
import { PrimaryButton } from "../../button/button";
import Select from "../../select/select";
import ImageUploader from "../../imageUpload/imageUpload";
import Toggle from "../../toggle/toggle";
import uploadImageIcon from "@/src/assets/dashboardIcons/uploadImageIcon.svg";
import useServiceQueries from "@/src/hooks/dashboardQueries/serviceQueries";
import Spinner from "../../spinner";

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
    data?.category?._id || ""
  );
  const [availableOptions, setAvailableOptions] = useState<
    Array<{ label: string; value: string }>
  >([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    allServiceCategories,
    createService,
    updateService,
    generateServiceId,
  } = useServiceQueries();

  // Update available options when category changes
  useEffect(() => {
    if (selectedCategory && allServiceCategories.data) {
      const category = allServiceCategories.data.find(
        (cat: any) => cat._id === selectedCategory
      );

      if (category && category.options) {
        setAvailableOptions(
          category.options.map((option: any) => ({
            label: option.name,
            value: option._id || "",
          }))
        );
      } else {
        setAvailableOptions([]);
      }
    } else {
      setAvailableOptions([]);
    }
  }, [selectedCategory, allServiceCategories.data]);

  // Update formik value when base64Image changes
  useEffect(() => {
    formik.setFieldValue("image", base64Image);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [base64Image]);

  const validationSchema = Yup.object({
    category: Yup.string().required("Service category is required"),
    service_option: Yup.string().required("Service option is required"),
    description: Yup.string().required("Description is required"),
    price: Yup.number()
      .required("Price is required")
      .positive("Price must be positive"),
    delivery_time: Yup.string().required("Estimated delivery time is required"),
    image: Yup.string().nullable().required("Service image is required"),
  });

  const formik = useFormik({
    initialValues: {
      category: data?.category?._id || "",
      service_option: data?.service_option?._id || "",
      description: data?.description || "",
      price: data?.price || "", // Price is initialized from data if available
      delivery_time: data?.delivery_time || "",
      availability: data?.availability !== undefined ? data.availability : true,
      image: data?.image || null,
    },
    validationSchema,
    onSubmit: async (values) => {
      if (!base64Image) {
        formik.setFieldError("image", "Service image is required");
        return;
      }

      setIsSubmitting(true);

      // If updating an existing service, use its ID
      if (data?._id) {
        const servicePayload = {
          category: values.category,
          service_option: values.service_option,
          service_id: data?.service_id,
          description: values.description,
          price: Number(values.price),
          image: base64Image || "",
          delivery_time: values.delivery_time,
          availability: values.availability,
        };

        // Update existing service
        updateService.mutate(
          {
            serviceId: data._id,
            ...servicePayload,
          },
          {
            onSuccess: () => {
              setIsSubmitting(false);
              onClose();
            },
            onError: () => {
              setIsSubmitting(false);
            },
          }
        );
      } else {
        try {
          // Generate service ID only when creating a new service and form is being submitted
          const serviceIdResponse = await new Promise((resolve, reject) => {
            generateServiceId.mutate(undefined, {
              onSuccess: (response) => {
                if (response?.service_id) {
                  resolve(response.service_id);
                } else {
                  reject(new Error("Failed to generate service ID"));
                }
              },
              onError: (error) => {
                console.error("Error generating service ID:", error);
                reject(error);
              },
            });
          });

          const servicePayload = {
            category: values.category,
            service_option: values.service_option,
            service_id: serviceIdResponse as string,
            description: values.description,
            price: Number(values.price),
            image: base64Image || "",
            delivery_time: values.delivery_time,
            availability: values.availability,
          };

          // Create new service with the freshly generated ID
          createService.mutate(servicePayload, {
            onSuccess: () => {
              setIsSubmitting(false);
              onClose();
            },
            onError: () => {
              setIsSubmitting(false);
            },
          });
        } catch (error) {
          console.error("Error during service creation:", error);
          setIsSubmitting(false);
        }
      }
    },
  });

  const handleCategoryChange = (option: { label: string; value: string }) => {
    formik.setFieldValue("category", option.value);
    formik.setFieldValue("service_option", ""); // Reset option when category changes
    formik.setFieldValue("price", ""); // Reset price when category changes
    setSelectedCategory(option.value);
  };

  // Check if categories are loading or empty
  const isCategoryLoading = allServiceCategories.isLoading;
  const hasCategoryData =
    allServiceCategories.data && allServiceCategories.data.length > 0;

  return (
    <form onSubmit={formik.handleSubmit} className="flex flex-col gap-5 p-3">
      <div className="flex justify-center mb-4 relative">
        <ImageUploader
          apiImage={base64Image || undefined}
          onBase64Change={(image) => setBase64Image(image)}
          placeholderText="Upload Service Image *"
          width={150}
          height={150}
          defaultIcon={uploadImageIcon}
        />
        {formik.touched.image && formik.errors.image && (
          <div className="text-red-500 text-sm absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-6">
            {formik.errors.image as string}
          </div>
        )}
      </div>

      {/* Category Selection */}
      <Select
        options={
          allServiceCategories.data?.map((category: any) => ({
            label: category.name,
            value: category._id,
          })) || []
        }
        onSelect={handleCategoryChange}
        value={formik.values.category}
        label="Service Category *"
        placeholder={
          isCategoryLoading
            ? "Loading categories..."
            : hasCategoryData
            ? "Select service category"
            : "No categories available"
        }
        name="category"
        error={
          formik.touched.category && formik.errors.category
            ? (formik.errors.category as string)
            : undefined
        }
        disabled={isCategoryLoading || !hasCategoryData}
      />

      {/* Service Option Selection */}
      <Select
        options={availableOptions}
        onSelect={(option: { label: string; value: string }) => {
          formik.setFieldValue("service_option", option.value);
          // Find the selected category and option to set the price
          const currentCategory = allServiceCategories.data?.find(
            (cat: any) => cat._id === formik.values.category
          );
          if (currentCategory && currentCategory.options) {
            const selectedOpt = currentCategory.options.find(
              (opt: any) => opt._id === option.value
            );
            if (selectedOpt && typeof selectedOpt.price === "number") {
              formik.setFieldValue("price", selectedOpt.price.toString());
            }
          }
        }}
        value={formik.values.service_option}
        label="Service Option *"
        placeholder={
          !formik.values.category
            ? "Select a category first"
            : availableOptions.length === 0
            ? "No options available"
            : "Select service option"
        }
        name="service_option"
        disabled={!formik.values.category || availableOptions.length === 0}
        error={
          formik.touched.service_option && formik.errors.service_option
            ? (formik.errors.service_option as string)
            : undefined
        }
      />

      {/* Description */}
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

      {/* Price */}
      <PrimaryInput
        name="price"
        type="number"
        placeholder="Auto-filled based on service option"
        label="Price Per Service *"
        value={formik.values.price}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        disabled={!!formik.values.service_option} // Disable if a service option is selected
        error={
          formik.touched.price && formik.errors.price
            ? (formik.errors.price as string)
            : undefined
        }
      />

      {/* Delivery Time */}
      <PrimaryInput
        name="delivery_time"
        placeholder="e.g. 2 hours, 1 day"
        label="Estimated Delivery Time *"
        value={formik.values.delivery_time}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        error={
          formik.touched.delivery_time && formik.errors.delivery_time
            ? (formik.errors.delivery_time as string)
            : undefined
        }
      />

      {/* Availability Toggle */}
      <div className="flex items-center gap-3">
        <span>Availability:</span>
        <Toggle
          onChange={() =>
            formik.setFieldValue("availability", !formik.values.availability)
          }
          checked={formik.values.availability}
        />
      </div>

      <div className="flex justify-end gap-4 mt-4">
        <PrimaryButton type="button" variant="transparent" onClick={onClose}>
          Cancel
        </PrimaryButton>
        <PrimaryButton type="submit" disabled={isSubmitting || !formik.isValid}>
          {isSubmitting ? (
            <>
              <Spinner size="size-4" /> Saving...
            </>
          ) : data ? (
            "Update Service"
          ) : (
            "Add Service"
          )}
        </PrimaryButton>
      </div>
    </form>
  );
};
