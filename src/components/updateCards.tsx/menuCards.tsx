import uploadImageIcon from "@/src/assets/dashboardIcons/uploadImageIcon.svg";
import { sidebarOptionAtom } from "@/src/store/uiAtoms";
import { useFormik } from "formik";
import { useAtom, useAtomValue, useSetAtom } from "jotai";
import React, { useState } from "react";
import * as Yup from "yup";

import useProductQuesries, {
  useGetUniversalCategories,
} from "@/src/hooks/dashboardQueries/productQueries";
import { authAtom } from "@/src/store/authAtoms";
import { isEmpty } from "lodash";
import ImageUploader from "../imageUpload/imageUpload";
import { PrimaryInput } from "../inputs/input";
import Select from "../select/select";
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
    .positive("Price must be positive"),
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
  const auth: any = useAtomValue(authAtom);
  const [selectedCategories, setSelectedCategories] = React.useState<
    Record<string, any>[]
  >(
    data?.category
      ? Array.isArray(data.category)
        ? data.category
        : [data.category]
      : []
  );

  const formik = useFormik({
    initialValues: {
      name: data?.name ?? "",
      description: data?.description ?? "",
      merchant: auth?.merchant,
      inventory: data?.inventory ?? 0,
      category: data?.category
        ? Array.isArray(data.category)
          ? data.category.map((cat: any) => cat._id || cat)
          : [data.category._id || data.category]
        : [],
      price: data?.price ?? 0,
      image: data?.image ?? "",
      cost_price: data?.cost_price ?? 0,
    },
    validationSchema: menuCardValidationSchema,
    enableReinitialize: true,
    onSubmit: async (values) => {
      handleSubmit(values);
    },
  });
  const handleBase64Change = (base64String: string) => {
    setBase64Image(base64String);
    formik.setFieldValue("image", base64String);
  };

  const handleCategoriesChange = (category: any) => {
    let newData: any[] = selectedCategories;
    if (!newData.some((cat) => cat._id === category._id)) {
      newData = [...newData, category];
    }
    setSelectedCategories(newData);
    formik.setFieldValue(
      "category",
      newData.map((item) => item._id)
    );
  };
  const handleSubmit = (values: any) => {
    if (data) {
      const updatePayload = findDifferences(values, formik.initialValues);
      if (!isEmpty(updatePayload)) {
        updateProduct.mutateAsync({
          ...values,
          id: data?._id,
          category: values?.category?.map((item: any) => item?._id ?? item),
        });
      }
    } else {
      createNewProduct.mutate(values);
    }
  };
  const handleRemove = (category: any) => {
    const newData: any[] = selectedCategories?.filter(
      (item) => item._id !== category._id
    );
    setSelectedCategories(newData);
    formik.setFieldValue(
      "category",
      newData.map((item) => item._id)
    );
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
  return (
    <form onSubmit={formik.handleSubmit} className="flex flex-col gap-2">
      <ImageUploader
        className="mb-4 rounded-lg bg-gray-100"
        apiImage={formik.values.image}
        defaultIcon={uploadImageIcon}
        onBase64Change={handleBase64Change}
      />

      <PrimaryInput
        name="name"
        placeholder="Product name"
        label="Product Name"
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
        placeholder="Product description"
        label="Product Description"
        value={formik.values.description}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        error={
          formik.touched.description && formik.errors.description
            ? (formik.errors.description as string)
            : ""
        }
      />

      {!isEmpty(selectedCategories) && (
        <div>
          <span> Selected Categories:</span>
          <div className="flex items-center gap-3 flex-wrap">
            {selectedCategories.map((category, key) => {
              return (
                <p
                  key={key}
                  className="flex px-2.5 py-1 rounded-full border border-green gap-2 items-center"
                >
                  <span>{category.label ?? category?.name}</span>{" "}
                  <button
                    type="button"
                    className="hover:text-red-500"
                    onClick={() => handleRemove(category)}
                  >
                    x
                  </button>
                </p>
              );
            })}
          </div>
        </div>
      )}

      {!isEmpty(categories?.data?.categories) && (
        <Select
          onSelect={(option: { label: string; value: string }) => {
            handleCategoriesChange(option);
          }}
          variant="coloured"
          value={formik.values.category}
          label="Inventory Category"
          placeholder="Select product category"
          options={
            categories?.data?.categories?.map((item: any) => ({
              ...item,
              label: item.name,
            })) || []
          }
          name="category"
          error={
            formik.touched.category && formik.errors.category
              ? formik.errors.category
              : ""
          }
        />
      )}

      <PrimaryInput
        name="inventory"
        placeholder="Enter stock quantity"
        label="Number of stock available"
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
        name="cost_price"
        placeholder="NGN 300 per unit"
        label="Cost Price per unit"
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
        placeholder="NGN 300 per unit"
        label="Selling Price per unit"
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

      <div className="flex justify-end items-center gap-4 mt-[20px]">
        <button
          type="button"
          onClick={handleClose}
          className="text-black text-[16px] font-[500] leading-[24px]"
        >
          Cancel
        </button>
        <PrimaryButton
          type="submit"
          disabled={createNewProduct?.isPending || updateProduct?.isPending}
          width="w-fit"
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
  console.log({ data });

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
      className="flex flex-col gap-2"
    >
      <Select
        options={data?.categories?.map(
          (item: { name: string; _id: string }) => ({
            label: item.name,
            value: item._id,
          })
        )}
        onSelect={(option: { label: string; value: string }) => {
          formik.setFieldValue("tax_category_id", option.value);
        }}
        name="tax_category_id"
        placeholder="Product name"
        label="Category Name"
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
          className="text-black text-[16px] font-[500] leading-[24px]"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={newProductCategory?.isPending}
          className="bg-mid-green w-fit px-[50px] py-2.5 rounded-[10px] text-white text-[16px] font-[500] leading-[24px]"
        >
          {newProductCategory?.isPending ? <Spinner /> : "Save"}
        </button>
      </div>
    </form>
  );
};
