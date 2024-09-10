import uploadImageIcon from "@/src/assets/dashboardIcons/uploadImageIcon.svg";
import useInventoryQueries from "@/src/hooks/dashboardQueries/inventoryQueries";
import { sidebarOptionAtom } from "@/src/store/uiAtoms";
import {
  inventoryCategoryValidationSchema,
  inventorySettingsValidationSchema,
  inventoryValidationSchema,
} from "@/src/utils/validations";
import { useFormik } from "formik";
import { useAtom } from "jotai";
import React, { useState } from "react";
import ImageUploader from "../imageUpload/imageUpload";
import { PrimaryInput } from "../inputs/input";
import Select from "../select/select";
import Toggle from "../toggle/toggle";
type Props = {};

export const StockCards = (props: Props) => {
  const [opensideBar, setOpensideBar] = useAtom(sidebarOptionAtom);
  const [base64Image, setBase64Image] = useState<string | null>(null);
  const { allCategories } = useInventoryQueries();
  const [toggle, setToggle] = React.useState(true);
  const handleNameToggleChange = () => {
    setToggle(!toggle);
  };
  const formik = useFormik({
    initialValues: {
      inventory: {
        payload: {
          name: "",
          itemId: "",
          category: "",
          price: "",
          description: "",
          revenue: "",
          availability: false,
          rating: "",
        },
      },
    },
    validationSchema: inventoryValidationSchema,
    onSubmit: (values) => {
      console.log("Form submitted with values:", values);
    },
  });

  const handleBase64Change = (base64String: string) => {
    setBase64Image(base64String);
    formik.setFieldValue("image", base64String);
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
        apiImage=""
        defaultIcon={uploadImageIcon}
        onBase64Change={handleBase64Change}
      />

      <PrimaryInput
        name="inventory.payload.name"
        placeholder="Product name"
        label="Product Name"
        value={formik.values.inventory.payload.name}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        error={
          formik.touched.inventory?.payload?.name &&
          formik.errors.inventory?.payload?.name
            ? formik.errors.inventory?.payload?.name
            : undefined
        }
      />
      <PrimaryInput
        name="inventory.payload.itemId"
        placeholder="Item Id"
        label="Item Id"
        value={formik.values.inventory.payload.itemId}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        error={
          formik.touched.inventory?.payload?.itemId &&
          formik.errors.inventory?.payload?.itemId
            ? formik.errors.inventory?.payload?.itemId
            : undefined
        }
      />
      <Select
        onSelect={(option: { label: string; value: string }) => {
          formik.setFieldValue("inventory.payload.category", option.value);
        }}
        variant="coloured"
        value={formik.values.inventory.payload.category}
        label="Inventory Category"
        placeholder="Select Inventory category"
        options={allCategories?.data?.categories || []}
        name="category"
      />
      <PrimaryInput
        name="inventory.payload.price"
        placeholder="NGN 300 per unit"
        label="Price per unit"
        value={formik.values.inventory.payload.price}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        error={
          formik.touched.inventory?.payload?.price &&
          formik.errors.inventory?.payload?.price
            ? formik.errors.inventory?.payload?.price
            : undefined
        }
      />
      <PrimaryInput
        name="inventory.payload.description"
        placeholder="Product description"
        label="Product description"
        value={formik.values.inventory.payload.description}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        error={
          formik.touched.inventory?.payload?.description &&
          formik.errors.inventory?.payload?.description
            ? formik.errors.inventory?.payload?.description
            : undefined
        }
      />
      <PrimaryInput
        name="inventory.payload.revenue"
        placeholder="NGN 300 per unit"
        label="Expected Revenue"
        value={formik.values.inventory.payload.revenue}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        error={
          formik.touched.inventory?.payload?.revenue &&
          formik.errors.inventory?.payload?.revenue
            ? formik.errors.inventory?.payload?.revenue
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
          onClick={() => setOpensideBar(!opensideBar)}
          className="text-black text-[16px] font-[500] leading-[24px]"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="bg-[#F17B3A] w-fit px-[50px] py-[20px] rounded-[10px] text-white text-[16px] font-[500] leading-[24px]"
        >
          Save
        </button>
      </div>
    </form>
  );
};

export const StockCategoryCards = () => {
  const { createCategory } = useInventoryQueries();
  const [opensideBar, setOpensideBar] = useAtom(sidebarOptionAtom);
  const [base64Image, setBase64Image] = useState<string | null>(null);

  const formik = useFormik({
    initialValues: {
      name: "",
      icon: null,
    },
    validationSchema: inventoryCategoryValidationSchema,
    onSubmit: (values) => {
      console.log("Form Submitted", values);
      createCategory.mutate(values);
    },
  });

  const handleBase64Change = (base64String: string) => {
    setBase64Image(base64String);
    formik.setFieldValue("icon", base64String);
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
        apiImage=""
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
            ? formik.errors.name
            : undefined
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
          className="bg-[#F17B3A] w-fit px-[50px] py-[20px] rounded-[10px] text-white text-[16px] font-[500] leading-[24px]"
        >
          Save
        </button>
      </div>
    </form>
  );
};

export const StockSettingsCards = () => {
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
