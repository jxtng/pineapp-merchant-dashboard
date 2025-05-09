"use client";

import { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { PrimaryButton } from "@/src/components/button/button";
import { PrimaryInput } from "@/src/components/inputs/input";
import { ServiceOption } from "@/src/api/types";
import useServiceQueries from "@/src/hooks/dashboardQueries/serviceQueries";
import Spinner from "../../spinner";

interface ServiceOptionFormProps {
  data?: ServiceOption;
  categoryId?: string;
  categoryName?: string;
  onClose: () => void;
}

export const ServiceOptionForm = ({
  data,
  categoryId,
  categoryName,
  onClose,
}: ServiceOptionFormProps) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { addServiceOption, updateServiceOption } = useServiceQueries();

  const formik = useFormik({
    initialValues: {
      name: data?.name || "",
      price: data?.price || 0,
    },
    validationSchema: Yup.object({
      name: Yup.string().required("Option name is required"),
      price: Yup.number()
        .min(0, "Price must be at least 0")
        .required("Price is required"),
    }),
    onSubmit: async (values) => {
      setIsSubmitting(true);
      try {
        if (data?._id && categoryId) {
          // Update existing option
          await updateServiceOption.mutateAsync({
            categoryId,
            optionId: data._id,
            ...values,
          });
        } else if (categoryId) {
          // Add new option
          await addServiceOption.mutateAsync({
            categoryId,
            option: {
              name: values.name,
              price: Number(values.price),
            },
          });
        }
        onClose();
      } catch (error) {
        console.error("Error saving service option:", error);
      } finally {
        setIsSubmitting(false);
      }
    },
  });

  return (
    <form onSubmit={formik.handleSubmit} className="space-y-6">
      <div className="mb-6">
        <p className="text-gray-500 text-base font-medium mb-4">
          {data ? "Edit" : "Add"} service option{" "}
          {categoryName && `for ${categoryName}`}
        </p>
      </div>

      <div className="space-y-4">
        <PrimaryInput
          label="Option Name"
          placeholder="Enter option name"
          name="name"
          variant="plain"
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
          label="Price"
          placeholder="Enter price"
          name="price"
          type="number"
          variant="plain"
          value={String(formik.values.price)}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={
            formik.touched.price && formik.errors.price
              ? formik.errors.price
              : undefined
          }
        />
      </div>

      <div className="pt-4 flex justify-end gap-4">
        <PrimaryButton type="button" variant="transparent" onClick={onClose}>
          Cancel
        </PrimaryButton>

        <PrimaryButton type="submit" disabled={isSubmitting || !formik.isValid}>
          {isSubmitting ? (
            <>
              <Spinner size="size-4" /> Saving...
            </>
          ) : data ? (
            "Update Option"
          ) : (
            "Add Option"
          )}
        </PrimaryButton>
      </div>
    </form>
  );
};
