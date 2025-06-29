import React, { useEffect, useState } from "react";
import uploadImageIcon from "@/src/assets/dashboardIcons/uploadImageIcon.svg";
import { sidebarOptionAtom } from "@/src/store/uiAtoms";
import { useFormik } from "formik";
import { useAtom, useAtomValue, useSetAtom } from "jotai";
import * as Yup from "yup";
import toast from "react-hot-toast";

import useProductQuesries, {
  useGetUniversalCategories,
} from "@/src/hooks/dashboardQueries/productQueries";
import useSubCategoryQueries from "@/src/hooks/dashboardQueries/useSubCategoryQueries";
import { authAtom } from "@/src/store/authAtoms";
import { isEmpty } from "lodash";
import ImageUploader from "../imageUpload/imageUpload";
import { PrimaryInput } from "../inputs/input";
import Select from "../select/select";
import SelectWithAddNew from "../select/SelectWithAddNew";
import Spinner from "../spinner";
import { findDifferences } from "@/src/utils/function";
import { PrimaryButton } from "../button/button";

const menuCardValidationSchema = Yup.object().shape({
  name: Yup.string().required("Product name is required"),
  description: Yup.string().required("Product description is required"),
  merchant: Yup.string().required("Merchant is required"),
  inventory: Yup.number()
    .required("Stock available is required")
    .positive("Stock must be positive")
    .integer("Stock must be a whole number"),
  price: Yup.number()
    .required("Price per unit is required")
    .positive("Price must be positive")
    .typeError("Price must be a number"),
  cost_price: Yup.number()
    .transform((value) => (isNaN(value) ? null : value))
    .typeError("Cost price must be a number"),
  category: Yup.array(Yup.string()).min(1, "Product category is required"),
  sub_category: Yup.array().nullable(),
  unit_of_measure: Yup.string(),
  image: Yup.string(),
});

export const MenuCard = ({
  data,
  setSelected,
}: {
  data?: Record<string, any> | null;
  setSelected?: (x: any) => void;
}) => {
  const { createNewProduct, categories, updateProduct } = useProductQuesries();
  const setOpensideBar = useSetAtom(sidebarOptionAtom);
  const [base64Image, setBase64Image] = useState<string | null>(null);
  const [selectedCategoryId, setSelectedCategoryId] = useState<
    string | undefined
  >(data?.category?.[0]?._id || data?.category?.[0] || undefined);
  const { getSubCategories, createSubCategory } =
    useSubCategoryQueries(selectedCategoryId);

  const auth: any = useAtomValue(authAtom);
  const formik = useFormik<Yup.InferType<typeof menuCardValidationSchema>>({
    initialValues: {
      name: data?.name ?? "",
      description: data?.description ?? "",
      merchant: auth?.merchant,
      inventory: data?.inventory ?? 0,
      category: data?.category
        ? Array.isArray(data.category)
          ? [data.category[0]?._id || data.category[0]]
          : [data.category._id || data.category]
        : [],
      sub_category: data?.sub_category || [],
      price: data?.price ?? 0,
      image: data?.image ?? "",
      cost_price: data?.cost_price ?? 0,
      unit_of_measure: data?.unit_of_measure ?? "",
    },
    validationSchema: menuCardValidationSchema,
    enableReinitialize: true,
    onSubmit: async (values) => {
      handleSubmit(values);
    },
  });

  // If in edit mode, mark all fields as touched initially
  useEffect(() => {
    if (data) {
      const touchedFields = Object.keys(formik.values).reduce((acc, field) => {
        acc[field] = true;
        return acc;
      }, {} as Record<string, boolean>);
      formik.setTouched(touchedFields);
    }
  }, [data, formik]);

  const handleBase64Change = (base64String: string) => {
    setBase64Image(base64String);
    formik.setFieldValue("image", base64String);
  };
  const handleSubmit = (values: any) => {
    const submissionValues = {
      ...values,
      price: Number(values.price),
      cost_price: Number(values.cost_price),
      inventory: Number(values.inventory),
      category: values?.category?.map((item: any) => item?._id ?? item),
      sub_category: values?.sub_category?.filter(Boolean) || [],
    };

    if (data) {
      const updatePayload = findDifferences(
        submissionValues,
        formik.initialValues
      );
      if (!isEmpty(updatePayload)) {
        updateProduct.mutateAsync({
          ...submissionValues,
          id: data?._id,
        });
      }
    } else {
      createNewProduct.mutate(submissionValues);
    }
  };

  const handleClose = () => {
    setOpensideBar(false);
    if (setSelected) {
      setSelected(null);
    }
  };
  if (createNewProduct.isSuccess || updateProduct.isSuccess) {
    handleClose();
  }
  const isFormValid = formik.isValid && Object.keys(formik.touched).length > 0;

  return (
    <form onSubmit={formik.handleSubmit} className="flex flex-col gap-4">
      <ImageUploader
        className="mb-4 rounded-lg bg-gray-100"
        apiImage={formik.values.image}
        defaultIcon={uploadImageIcon}
        onBase64Change={handleBase64Change}
        width={200}
        height={200}
      />{" "}
      <div className="space-y-1">
        <Select
          options={
            categories?.data?.categories?.map((item: any) => ({
              ...item,
              label: item.name,
              value: item._id,
            })) || []
          }
          onSelect={(option: any) => {
            formik.setFieldValue("category", [option.value]);
            formik.setFieldValue("sub_category", []); // Reset subcategory when category changes
            setSelectedCategoryId(option.value); // Set selected category to trigger subcategory loading
          }}
          value={formik.values.category?.[0] || ""}
          label="Select Parent Category *"
          placeholder="e.g. Food Processing & Packaging"
          name="category"
          error={
            formik.touched.category && formik.errors.category
              ? formik.errors.category[0]
              : ""
          }
        />
        {categories?.data?.categories?.length === 0 && (
          <p className="text-xs text-amber-600 px-1 mt-1">
            No parent categories available. Please add a parent category first
            using the "+ Add Parent Category" button above.
          </p>
        )}
      </div>
      {selectedCategoryId && (
        <SelectWithAddNew
          name="sub_category"
          placeholder="Select or add new subcategory"
          label="Product Sub Category"
          options={(getSubCategories.data?.sub_categories || []).map(
            (item: any) => ({
              label: item.name,
              value: item._id,
            })
          )}
          value={formik.values.sub_category?.[0] || ""}
          onSelect={(option) => {
            formik.setFieldValue("sub_category", [option.value]);
          }}
          onAddNew={(name) => {
            // Show a loading notification
            const loadingToastId = toast.loading(
              `Creating subcategory "${name}"...`
            );

            // Keep track of the new subcategory id for highlighting
            let newSubCategoryId: string | null = null;
            createSubCategory.mutate(
              {
                name,
                icon: "",
              },
              {
                onSuccess: (data) => {
                  // Dismiss loading notification
                  toast.dismiss(loadingToastId);

                  // Store the new subcategory ID
                  newSubCategoryId = data?.data?._id || null;

                  // Auto-select the newly created subcategory
                  if (newSubCategoryId) {
                    formik.setFieldValue("sub_category", [newSubCategoryId]);
                    // Highlight the newly created subcategory field briefly
                    const subCategoryField = document.querySelector(
                      `[name="sub_category"]`
                    );
                    if (subCategoryField) {
                      subCategoryField.classList.add(
                        "border-success",
                        "bg-success-light/20",
                        "animate-successPulse"
                      );
                      setTimeout(() => {
                        subCategoryField.classList.remove(
                          "border-success",
                          "bg-success-light/20",
                          "animate-successPulse"
                        );
                      }, 3000);
                    }
                  }
                },
                onError: (error) => {
                  // Dismiss loading notification in case of error
                  toast.dismiss(loadingToastId);

                  // Show detailed error message
                  toast.error(
                    `Failed to create subcategory: ${
                      error?.message || "Unknown error"
                    }`
                  );
                },
              }
            );
          }}
          isLoading={getSubCategories.isLoading}
          isCreating={createSubCategory.isPending}
          error={
            formik.touched.sub_category && formik.errors.sub_category
              ? (formik.errors.sub_category as string)
              : ""
          }
        />
      )}
      <PrimaryInput
        name="name"
        placeholder="e.g. Pizza"
        label="Product Name *"
        value={formik.values.name}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        error={
          formik.touched.name && formik.errors.name
            ? (formik.errors.name as string)
            : ""
        }
      />
      <PrimaryInput
        name="description"
        placeholder="e.g. Pineapple Coated Pizza"
        label="Product Description *"
        value={formik.values.description}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        error={
          formik.touched.description && formik.errors.description
            ? (formik.errors.description as string)
            : ""
        }
      />
      <PrimaryInput
        name="inventory"
        placeholder="e.g. 100 Cartons"
        label="Stock quantity (Number of stock available) *"
        type="number"
        value={formik.values.inventory}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        error={
          formik.touched.inventory && formik.errors.inventory
            ? (formik.errors.inventory as string)
            : ""
        }
      />
      <PrimaryInput
        name="unit_of_measure"
        placeholder="e.g. carton, litre or kg"
        label="Stock Metric Unit (e.g. Cartons, KG) *"
        value={formik.values.unit_of_measure}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        error={
          formik.touched.unit_of_measure && formik.errors.unit_of_measure
            ? (formik.errors.unit_of_measure as string)
            : undefined
        }
      />
      <PrimaryInput
        name="cost_price"
        placeholder="e.g. NGN 300 per portion"
        label="Cost/Base Price"
        type="number"
        value={formik.values.cost_price}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        error={
          formik.touched.cost_price && formik.errors.cost_price
            ? (formik.errors.cost_price as string)
            : ""
        }
      />
      <PrimaryInput
        name="price"
        placeholder="NGN 300 per portion"
        label="Selling Price per unit *"
        type="number"
        value={formik.values.price}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        error={
          formik.touched.price && formik.errors.price
            ? (formik.errors.price as string)
            : ""
        }
      />
      <PrimaryInput
        name="expected_revenue"
        placeholder="Automatically calculated"
        label="Total Expected Revenue"
        type="number"
        value={formik.values.price * formik.values.inventory}
        disabled={true}
      />
      <div className="flex justify-end items-center gap-4 mt-[20px]">
        <button
          type="button"
          onClick={handleClose}
          className="text-neutral-800 text-[16px] font-[500] leading-[24px]"
        >
          Cancel
        </button>
        <PrimaryButton
          type="submit"
          disabled={
            createNewProduct?.isPending ||
            updateProduct?.isPending ||
            !isFormValid
          }
        >
          {createNewProduct?.isPending || updateProduct?.isPending ? (
            <Spinner />
          ) : data ? (
            "Update"
          ) : (
            "Save"
          )}
        </PrimaryButton>
      </div>
    </form>
  );
};

const categoryvalidationSchema = Yup.object({
  tax_category_id: Yup.string()
    .required("Category name is required")
    .min(2, "Category name must be at least 2 characters long")
    .max(30, "Category name cannot be more than 50 characters"),
});
export const MenuCartegoryCard = () => {
  const { newProductCategory } = useProductQuesries();
  const [opensideBar, setOpensideBar] = useAtom(sidebarOptionAtom);
  const { data } = useGetUniversalCategories();

  const formik = useFormik({
    initialValues: {
      tax_category_id: "",
    },
    validationSchema: categoryvalidationSchema,
    onSubmit: (values) => {
      newProductCategory.mutate(values);
    },
  });
  if (newProductCategory.isSuccess) {
    setOpensideBar(false);
  }
  return (
    <form
      onSubmit={(e) => {
        formik.handleSubmit(e);
      }}
      className="flex flex-col gap-4"
    >
      {" "}
      <div className="bg-blue-50 p-3 rounded-md mb-2">
        <p className="text-sm text-blue-700">
          <strong>Note:</strong> You need to add a parent category before you
          can create products with it. This step creates the main category in
          your account that will be available for your products.
        </p>
      </div>{" "}
      <Select
        options={
          data?.categories?.map((item: { name: string; _id: string }) => ({
            label: item.name,
            value: item._id,
          })) ?? []
        }
        onSelect={(option: { label: string; value: string }) => {
          formik.setFieldValue("tax_category_id", option.value);
        }}
        name="tax_category_id"
        placeholder="Select parent category"
        label="Parent Category Name"
        value={formik.values.tax_category_id}
        searchable
        error={
          formik.touched.tax_category_id && formik.errors.tax_category_id
            ? formik.errors.tax_category_id
            : ""
        }
      />
      <div className="flex justify-end items-center gap-4 mt-[20px]">
        <button
          type="button"
          onClick={() => setOpensideBar(!opensideBar)}
          className="text-neutral-800 text-[16px] font-[500] leading-[24px]"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={newProductCategory?.isPending}
          className="bg-primary w-fit px-[50px] py-2.5 rounded-[10px] text-white text-[16px] font-[500] leading-[24px]"
        >
          {newProductCategory?.isPending ? <Spinner /> : "Save"}
        </button>
      </div>
    </form>
  );
};
