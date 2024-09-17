import uploadImageIcon from "@/src/assets/dashboardIcons/uploadImageIcon.svg";
import { sidebarOptionAtom } from "@/src/store/uiAtoms";
import { useFormik } from "formik";
import { useAtom } from "jotai";
import { useState } from "react";
import * as Yup from "yup";

import useProductQuesries from "@/src/hooks/dashboardQueries/productQueries";
import ImageUploader from "../imageUpload/imageUpload";
import { PrimaryInput } from "../inputs/input";
import Spinner from "../spinner";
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

export const MenuCard = () => {
  const { createNewProduct } = useProductQuesries();
  const [opensideBar, setOpensideBar] = useAtom(sidebarOptionAtom);
  const [base64Image, setBase64Image] = useState<string | null>(null);
  const formik = useFormik({
    initialValues: {
      name: "",
      description: "",
      merchant: "",
      inventory: 0,
      // stock_available: 0,
      price: 0,
      image: "",
    },
    validationSchema: menuCardValidationSchema,
    onSubmit: (values) => {
      console.log("Form Submitted", values);
      createNewProduct.mutate(values);
    },
  });
  const handleBase64Change = (base64String: string) => {
    setBase64Image(base64String);
    formik.setFieldValue("image", base64String);
  };
  return (
    <form onSubmit={formik.handleSubmit} className="flex flex-col gap-2">
      <ImageUploader
        className="mb-4 w-[239px] rounded-lg h-[273px]"
        apiImage=""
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
            ? formik.errors.name
            : undefined
        }
      />
      <PrimaryInput
        name="price"
        placeholder="NGN 300 per unit"
        label="Price per unit"
        type="number"
        value={formik.values.price}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        error={
          formik.touched.price && formik.errors.price
            ? formik.errors.price
            : undefined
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
            ? formik.errors.description
            : undefined
        }
      />
      <PrimaryInput
        name="merchant"
        placeholder="merchant"
        label="Merchant"
        value={formik.values.merchant}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        error={
          formik.touched.merchant && formik.errors.merchant
            ? formik.errors.merchant
            : undefined
        }
      />
      <PrimaryInput
        name="inventory"
        placeholder="Enter stock quantity"
        label="Inventory"
        type="number"
        value={formik.values.inventory}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        error={
          formik.touched.inventory && formik.errors.inventory
            ? formik.errors.inventory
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
          disabled={formik.isSubmitting}
          className="bg-[#F17B3A] w-fit px-[50px] py-[20px] rounded-[10px] text-white text-[16px] font-[500] leading-[24px]"
        >
          {formik.isSubmitting ? "Saving..." : "Save"}
        </button>
      </div>
    </form>
  );
};

const categoryvalidationSchema = Yup.object({
  name: Yup.string()
    .required("Category name is required")
    .min(2, "Category name must be at least 2 characters long")
    .max(30, "Category name cannot be more than 50 characters"),
});
export const MenuCartegoryCard = () => {
  const { newProductCategory } = useProductQuesries();
  const [opensideBar, setOpensideBar] = useAtom(sidebarOptionAtom);

  const formik = useFormik({
    initialValues: {
      name: "",
    },
    validationSchema: categoryvalidationSchema,
    onSubmit: (values) => {
      console.log("Form Submitted", values);
      newProductCategory.mutate(values);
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
          disabled={newProductCategory?.isPending}
          className="bg-[#F17B3A] w-fit px-[50px] py-[20px] rounded-[10px] text-white text-[16px] font-[500] leading-[24px]"
        >
          {newProductCategory?.isPending ? <Spinner /> : "Save"}
        </button>
      </div>
    </form>
  );
};
