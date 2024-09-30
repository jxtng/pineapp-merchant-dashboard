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
import React, { useState } from "react";
import ImageUploader from "../imageUpload/imageUpload";
import { PrimaryInput } from "../inputs/input";
import Select from "../select/select";
import Spinner from "../spinner";
import Toggle from "../toggle/toggle";

export const InventoryCards = ({
  data,
  setSelected,
}: {
  data?: Record<string, any> | null;
  setSelected?: (x: any) => void;
}) => {
  const setOpensideBar = useSetAtom(sidebarOptionAtom);
  const [base64Image, setBase64Image] = useState<string | null>(null);
  const { allCategories, createNewInventory, updateInventory } =
    useInventoryQueries();
  const [toggle, setToggle] = React.useState(true);

  const [selectedCategories, setSelectedCategories] = React.useState<
    Record<string, any>[]
  >(data ? data?.category : []);
  console.log({ data });
  const handleNameToggleChange = () => {
    setToggle(!toggle);
  };
  const {} = useInventoryQueries();
  const formik = useFormik({
    initialValues: {
      name: data?.name ?? "",
      category: data?.category ?? [],
      expected_revenue: data?.expected_revenue ?? 0,
      description: data?.description ?? "",
      availability: data?.availability ?? false,
      rating: data?.rating ?? 0,
      price: data?.price ?? 0,
      image: data?.image ?? "",
      inventory: data?.inventory ?? 0,
      cost_price: data?.cost_price ?? 0,
    },
    validationSchema: inventoryValidationSchema,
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
        updateInventory.mutateAsync({
          ...values,
          id: data?._id,
          category: values?.category?.map((item: any) => item?._id ?? item),
        });
      }
    } else {
      createNewInventory.mutate(values);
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
  if (createNewInventory.isSuccess || updateInventory.isSuccess) {
    handleClose();
  }
  return (
    <form onSubmit={formik.handleSubmit} className="flex flex-col gap-2">
      <ImageUploader
        className="mb-4 w-[239px] rounded-lg h-[273px]"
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
            : undefined
        }
      />
      {!isEmpty(selectedCategories) && (
        <div>
          <span> Selected Categories:</span>
          <div className="flex items-center gap-3 flex-wrap">
            {selectedCategories.map((category, key) => (
              <p
                key={key}
                className="flex px-2.5 py-1 rounded-full border border-green gap-2 items-center"
              >
                <span>{category.label ?? category?.name}</span>{" "}
                <button
                  className="hover:text-red-500"
                  onClick={() => handleRemove(category)}
                >
                  x
                </button>
              </p>
            ))}
          </div>
        </div>
      )}
      <Select
        onSelect={(option: { label: string; value: string }) => {
          handleCategoriesChange(option);
        }}
        variant="coloured"
        value={formik.values.category}
        label="Inventory Category"
        placeholder="Select Inventory category"
        options={allCategories?.data || []}
        name="category"
        error={
          formik.touched.category && formik.errors.category
            ? (formik.errors.category as string)
            : undefined
        }
      />
      <PrimaryInput
        name="inventory"
        placeholder=""
        type="number"
        label="Inventory"
        value={formik.values.inventory}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        error={
          formik.touched.inventory && formik.errors.inventory
            ? (formik.errors.inventory as string)
            : undefined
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
            : undefined
        }
      />

      <PrimaryInput
        name="expected_revenue"
        placeholder=""
        type="number"
        label="Expected Revenue"
        value={formik.values.expected_revenue}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        error={
          formik.touched.expected_revenue && formik.errors.expected_revenue
            ? (formik.errors.expected_revenue as string)
            : undefined
        }
      />
      <PrimaryInput
        name="rating"
        placeholder=""
        type="number"
        label="Rating"
        value={formik.values.rating}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        error={
          formik.touched.rating && formik.errors.rating
            ? (formik.errors.rating as string)
            : undefined
        }
      />
      <PrimaryInput
        name="description"
        placeholder="Product description"
        label="Product description"
        value={formik.values.description}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        error={
          formik.touched.description && formik.errors.description
            ? (formik.errors.description as string)
            : undefined
        }
      />
      <div className="flex mt-[20px] items-center justify-start gap-3">
        <p className="text-[#008B4D] font-[500] whitespace-nowrap text-[16px] leading-[24px]">
          Perishables ?
        </p>
        <div className="flex gap-3 leading-relaxed items-center justify-center">
          false
          <Toggle onChange={handleNameToggleChange} label="" checked={toggle} />
          true
        </div>
      </div>

      <div className="flex justify-end items-center gap-4 mt-[20px]">
        <button
          type="button"
          onClick={handleClose}
          className="text-black text-[16px] font-[500] leading-[24px]"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={createNewInventory?.isPending || updateInventory?.isPending}
          className="bg-[#F17B3A] w-fit px-[50px] py-[20px] rounded-[10px] text-white text-[16px] font-[500] leading-[24px]"
        >
          {createNewInventory?.isPending || updateInventory?.isPending ? (
            <Spinner />
          ) : data ? (
            "Update"
          ) : (
            "Save"
          )}
        </button>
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
  const [opensideBar, setOpensideBar] = useAtom(sidebarOptionAtom);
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
    setOpensideBar(false);
  const handleBase64Change = (base64String: string) => {
    setBase64Image(base64String);
    formik.setFieldValue("icon", base64String);
  };
  const handleClose = () => {
    setOpensideBar(false);
    if (setSelectedCategory) {
      setSelectedCategory(null);
    }
  };
  return (
    <form
      onSubmit={(e) => {
        console.log("Form is being submitted");
        formik.handleSubmit(e);
      }}
      className="flex flex-col gap-2"
    >
      <ImageUploader
        className="mb-4 w-[239px] rounded-lg h-[273px]"
        apiImage={formik.values.icon}
        defaultIcon={uploadImageIcon}
        onBase64Change={handleBase64Change}
      />
      <PrimaryInput
        name="name"
        placeholder="Product name"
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

      <div className="flex justify-end items-center gap-4 mt-[20px]">
        <button
          type="button"
          onClick={handleClose}
          className="text-black text-[16px] font-[500] leading-[24px]"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={createCategory?.isPending}
          className="bg-[#F17B3A] w-fit px-[50px] py-[20px] rounded-[10px] text-white text-[16px] font-[500] leading-[24px]"
        >
          {createCategory?.isPending || updateCategory?.isPending ? (
            <Spinner />
          ) : data ? (
            "Update"
          ) : (
            "Save"
          )}
        </button>
      </div>
    </form>
  );
};

export const InventorySettingsCards = () => {
  const [opensideBar, setOpensideBar] = useAtom(sidebarOptionAtom);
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
        console.log("Form is being submitted");
        formik.handleSubmit(e);
      }}
      className="flex flex-col gap-2"
    >
      <div className="grid gap-2 grid-cols-2">
        <PrimaryInput
          name="prouct_category"
          placeholder="Instock"
          label="Stock Available (Quantity)"
        />
        <PrimaryInput
          name="prouct_price"
          placeholder="132"
          label="Price/items/Quantity available"
        />
        <PrimaryInput
          name="prouct_price"
          placeholder="litre"
          label="Value/unit"
        />
        <PrimaryInput
          name="prouct_price"
          placeholder="NGN     300 per unit"
          label="Price per unit"
        />
      </div>
      <PrimaryInput name="category" placeholder="All" label="Category" />
      <PrimaryInput
        name="prouct_category"
        placeholder="Instock"
        label="Stock Available (Quantity)"
      />
      <PrimaryInput
        name="prouct_price"
        placeholder="132"
        label="Price/items/Quantity available"
      />
      <PrimaryInput
        name="prouct_price"
        placeholder="litre"
        label="Value/unit"
      />
      <PrimaryInput
        name="prouct_price"
        placeholder="NGN     300 per unit"
        label="Price per unit"
      />
      <div className="flex justify-end items-center gap-4 mt-[20px]">
        <button
          onClick={() => setOpensideBar(!opensideBar)}
          className="text-black text-[16px] font-[500] leading-[24px]"
        >
          Cancel
        </button>
        <button className="bg-[#F17B3A] w-fit px-[50px] py-[20px] rounded-[10px] text-white text-[16px] font-[500] leading-[24px]">
          Save
        </button>
      </div>
    </form>
  );
};
