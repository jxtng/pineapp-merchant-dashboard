import React, { useEffect, useState } from "react";
import uploadImageIcon from "@/src/assets/dashboardIcons/uploadImageIcon.svg";
import useInventoryQueries from "@/src/hooks/dashboardQueries/inventoryQueries";
import { sidebarOptionAtom } from "@/src/store/uiAtoms";
import { findDifferences } from "@/src/utils/function";
import {
  inventoryCategoryValidationSchema,
  inventorySettingsValidationSchema,
  inventoryValidationSchema,
} from "@/src/utils/validations";
import { useFormik } from "formik";
import { useAtom, useSetAtom } from "jotai";
import { isEmpty } from "lodash";
import ImageUploader from "../imageUpload/imageUpload";
import { PrimaryInput } from "../inputs/input";
import Select from "../select/select";
import Spinner from "../spinner";
import Toggle from "../toggle/toggle";
import { allCategoriesMock } from "@/src/mocks/allCategoriesMock";
import toast from "react-hot-toast";
import { PrimaryButton } from "../button/button";

export const InventoryCards = ({
  data,
  setSelected,
}: {
  data?: Record<string, any> | null;
  setSelected?: (x: any) => void;
}) => {
  const setOpenSidebar = useSetAtom(sidebarOptionAtom);
  const [base64Image, setBase64Image] = useState<string | null>(null);
  const { createNewInventory, updateInventory, allCategories } =
    useInventoryQueries();
  const [purchaseTaxToggle, setPurchaseTaxToggle] = useState(false);
  const [vatToggle, setVatToggle] = useState(false);

  const [selectedCategories, setSelectedCategories] = useState<
    Record<string, any>[]
  >(
    data?.category
      ? Array.isArray(data.category)
        ? data.category
        : [data.category]
      : []
  );

  const handleNameToggleChange = () => {
    formik.setFieldValue("perishable", !formik.values.perishable);
  };

  const handlePurchaseTaxToggleChange = () => {
    setPurchaseTaxToggle(!purchaseTaxToggle);
  };

  const handleVatToggleChange = () => {
    setVatToggle(!vatToggle);
  };

  const {} = useInventoryQueries();

  const formik = useFormik({
    initialValues: {
      name: data?.name ?? "",
      category: data?.category
        ? Array.isArray(data.category)
          ? data.category.map((cat: any) => cat._id || cat)
          : [data.category._id || data.category]
        : [""],
      expected_revenue: data?.expected_revenue ?? "",
      description: data?.description ?? "",
      availability: data?.availability ?? false,
      price: data?.price ?? "",
      image: data?.image ?? "",
      inventory: data?.inventory ?? "",
      cost_price: data?.cost_price ?? "",
      perishable: data?.perishable ?? false,
    },
    validationSchema: inventoryValidationSchema,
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

  const handleBase64Change = (base64String: string, publicId: string) => {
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
    // Calculate expected_revenue right before submission
    const calculatedExpectedRevenue =
      values.inventory && values.price
        ? Number(values.inventory) * Number(values.price)
        : 0;

    // Create a new values object with the calculated expected_revenue
    const submissionValues = {
      ...values,
      expected_revenue: calculatedExpectedRevenue,
    };

    if (data) {
      const updatePayload = findDifferences(
        submissionValues,
        formik.initialValues
      );
      if (!isEmpty(updatePayload)) {
        updateInventory.mutateAsync({
          ...submissionValues,
          id: data?._id,
          category: submissionValues?.category?.map(
            (item: any) => item?._id ?? item
          ),
        });
      }
    } else {
      createNewInventory.mutate(submissionValues);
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
    setOpenSidebar(false);
    if (setSelected) {
      setSelected(null);
    }
  };

  if (createNewInventory.isSuccess || updateInventory.isSuccess) {
    handleClose();
  }

  const isFormValid = formik.isValid && Object.keys(formik.touched).length > 0;

  return (
    <form onSubmit={formik.handleSubmit} className="flex flex-col gap-6">
      <div className="pb-2">
        <ImageUploader
          apiImage={formik.values.image}
          defaultIcon={uploadImageIcon}
          onBase64Change={handleBase64Change}
          width={239}
          height={273}
        />
      </div>
      <PrimaryInput
        name="name"
        placeholder="Enter product name"
        label="Product Name *"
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
        placeholder="Brief description of product"
        label="Product Description *"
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
        name="inventory"
        placeholder="e.g. 100 Cartons"
        type="number"
        label="Stock Quantity *"
        value={formik.values.inventory}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        error={
          formik.touched.inventory && formik.errors.inventory
            ? (formik.errors.inventory as string)
            : undefined
        }
      />
      <div className="space-y-2">
        <Select
          onSelect={(option: { label: string; value: string }) => {
            formik.setFieldValue(
              "category",
              option.value === "all" ? [] : [option.value]
            );
          }}
          variant="coloured"
          value={formik.values.category[0] || "all"}
          label="Product Category"
          placeholder="e.g. Electronics"
          options={
            allCategories?.data.map(
              (item: {
                _id: string;
                name: string;
                tax_percentage: number;
                createdAt: string;
                updatedAt: string;
              }) => ({
                label: item.name,
                value: item._id,
              })
            ) || []
          }
          name="category"
          error={
            formik.touched.category && formik.errors.category
              ? (formik.errors.category as string)
              : undefined
          }
        />
      </div>
      <PrimaryInput
        name="cost_price"
        placeholder="e.g. NGN 300 per unit"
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
        placeholder="e.g. NGN 300 per unit"
        label="Selling Price per unit *"
        type="number"
        value={formik.values.price}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        error={
          formik.touched.price && formik.errors.price
            ? (formik.errors.price as string)
            : undefined
        }
      />{" "}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Expected Revenue
        </label>
        <div className="p-3 bg-gray-100 border rounded-md text-gray-700">
          #
          {formik.values.inventory && formik.values.price
            ? (formik.values.inventory * formik.values.price).toLocaleString()
            : "0"}
        </div>
        <input
          type="hidden"
          name="expected_revenue"
          value={
            formik.values.inventory && formik.values.price
              ? formik.values.inventory * formik.values.price
              : 0
          }
        />
      </div>
      <div className="flex mt-5 items-center justify-start gap-4">
        <p className="text-primary font-medium whitespace-nowrap text-base">
          Perishable?
        </p>

        <div className="flex gap-4 leading-relaxed items-start justify-center">
          <label className="flex items-center gap-2">
            <input
              type="radio"
              name="perishable"
              value="true"
              checked={formik.values.perishable}
              onChange={() => formik.setFieldValue("perishable", true)}
            />
            Yes
          </label>

          <label className="flex items-center gap-2">
            <input
              type="radio"
              name="perishable"
              value="false"
              checked={!formik.values.perishable}
              onChange={() => formik.setFieldValue("perishable", false)}
            />
            No
          </label>
        </div>
      </div>
      {/* Backend update needed to accommodate this */}
      <div className="flex gap-4 justify-between flex-wrap my-5">
        <div className="flex flex-col gap-3">
          <p className="text-neutral-800 font-medium whitespace-nowrap text-sm leading-[24px]">
            Does Purchase Tax Apply to this Item?
          </p>
          <Toggle
            onChange={handlePurchaseTaxToggleChange}
            label=""
            checked={purchaseTaxToggle}
          />
        </div>

        <div className="flex flex-col gap-3">
          <p className="text-neutral-800 font-medium whitespace-nowrap text-sm leading-[24px]">
            Does VAT Apply to this Item?
          </p>
          <Toggle
            onChange={handleVatToggleChange}
            label=""
            checked={vatToggle}
          />
        </div>
      </div>
      <div className="flex justify-end items-center gap-4 my-5">
        <PrimaryButton
          variant="transparent"
          type="button"
          onClick={handleClose}
        >
          Cancel
        </PrimaryButton>

        <PrimaryButton
          type="submit"
          disabled={
            createNewInventory?.isPending ||
            updateInventory?.isPending ||
            !isFormValid
          }
        >
          {createNewInventory?.isPending || updateInventory?.isPending ? (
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

export const InventoryCategoryCards = ({
  data,
  setSelectedCategory,
}: {
  data?: Record<string, any> | null;
  setSelectedCategory?: (x: any) => void;
}) => {
  const { createCategory, updateCategory } = useInventoryQueries();
  const [openSidebar, setOpenSidebar] = useAtom(sidebarOptionAtom);
  const [base64Image, setBase64Image] = useState<string | null>(null);

  const formik = useFormik({
    initialValues: {
      name: data?.name ?? "",
      icon: data?.icon ?? "",
    },

    validationSchema: inventoryCategoryValidationSchema,
    onSubmit: (values: any) => {
      try {
        if (data) {
          const updatePayload = findDifferences(values, formik.initialValues);
          if (!isEmpty(updatePayload)) {
            updateCategory.mutate({ ...values, id: data?._id });
          }
        } else {
          createCategory.mutate(values);
        }
      } catch (error) {}
    },
  });

  if (createCategory.isSuccess || updateCategory.isSuccess)
    setOpenSidebar(false);

  const handleBase64Change = (base64String: string) => {
    setBase64Image(base64String);
    formik.setFieldValue("icon", base64String);
  };

  const handleClose = () => {
    setOpenSidebar(false);
    if (setSelectedCategory) {
      setSelectedCategory(null);
    }
  };

  return (
    <form
      onSubmit={(e) => {
        formik.handleSubmit(e);
      }}
      className="flex flex-col gap-2"
    >
      <div className="pb-8">
        <ImageUploader
          width={239}
          height={273}
          apiImage={formik.values.icon}
          defaultIcon={uploadImageIcon}
          onBase64Change={handleBase64Change}
        />
      </div>

      <div className="space-y-6">
        <PrimaryInput
          name="name"
          placeholder="Enter category name"
          label="Category Name"
          value={formik.values.name}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={
            formik.touched.name && formik.errors.name
              ? (formik.errors.name as string)
              : undefined
          }
        />

        {/* <PrimaryInput
          name="number_of_items"
          placeholder="Enter number of items"
          label="Number of Items"
          value={formik.values.name}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={
            formik.touched.name && formik.errors.name
              ? (formik.errors.name as string)
              : undefined
          }
        /> */}
      </div>

      <div className="flex justify-end items-center gap-6 mt-10">
        <PrimaryButton
          type="button"
          onClick={handleClose}
          variant="transparent"
        >
          Cancel
        </PrimaryButton>
        <PrimaryButton type="submit" disabled={createCategory?.isPending}>
          {createCategory?.isPending || updateCategory?.isPending ? (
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

export const InventorySettingsCards = () => {
  const [openSidebar, setOpenSidebar] = useAtom(sidebarOptionAtom);
  const formik = useFormik({
    initialValues: {
      name: "",
      category: [],
      price: 0,
      availability: false,
      rating: 0,
      discount: 0,
      tags: [],
      merchant: "",
    },

    validationSchema: inventorySettingsValidationSchema,
    onSubmit: (values) => {
      console.log(values);
    },
  });
  return (
    <form
      onSubmit={(e) => {
        formik.handleSubmit(e);
      }}
      className="flex flex-col gap-2"
    >
      <div className="grid gap-2 grid-cols-2">
        <PrimaryInput
          name="product_category"
          placeholder="Enter product category"
          label="Stock Available (Quantity)"
        />
        <PrimaryInput
          name="product_price"
          placeholder="Enter product price"
          label="Price/items/Quantity available"
        />
        <PrimaryInput
          name="product_price"
          placeholder="Enter the value"
          label="Value/unit"
        />
        <PrimaryInput
          name="product_price"
          placeholder="Enter the price"
          label="Price per unit"
        />
      </div>
      <PrimaryInput name="category" placeholder="All" label="Category" />
      <PrimaryInput
        name="product_category"
        placeholder="Enter product category"
        label="Stock Available (Quantity)"
      />
      <PrimaryInput
        name="product_price"
        placeholder="Enter product price"
        label="Price/items/Quantity available"
      />
      <PrimaryInput
        name="product_price"
        placeholder="Enter the value"
        label="Value/unit"
      />
      <PrimaryInput
        name="product_price"
        placeholder="Enter the price"
        label="Price per unit"
      />

      <div className="flex justify-end items-center gap-4 mt-[20px]">
        <PrimaryButton
          variant="transparent"
          onClick={() => setOpenSidebar(!openSidebar)}
        >
          Cancel
        </PrimaryButton>
        <PrimaryButton>Save</PrimaryButton>
      </div>
    </form>
  );
};
