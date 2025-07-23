"use client";
import {
  getProductDefaultValues,
  NewCategory,
  newCategorySchema,
  NewProductInput,
  NewProductOutput,
  newProductSchema,
  Product,
} from "@/src/schemas/product.schema";
import { authAtom } from "@/src/store/authAtoms";
import { useAtomValue } from "jotai";
import { Controller, useForm } from "react-hook-form";
import ImageUploader from "../imageUpload/imageUpload";
import useProductMutations, {
  useGetUniversalCategories,
  useProductCategories,
} from "@/src/hooks/dashboardQueries/productQueries";
import SelectWithAddNew from "../select/SelectWithAddNew";
import toast from "react-hot-toast";
import useSubCategoryQueries from "@/src/hooks/dashboardQueries/useSubCategoryQueries";
import { PrimaryInput } from "../inputs/input";
import { PrimaryButton } from "../button/button";
import Spinner from "../spinner";
import { zodResolver } from "@hookform/resolvers/zod";
import { findDifferences } from "@/src/utils/function";
import { isEmpty } from "lodash";
import {
  FormControl,
  FormControlLabel,
  Radio,
  RadioGroup,
} from "@mui/material";
import Select from "../select/select";
import { CategoryAction } from "../dashboard/products/CategoryActions";
import { FaEllipsisV } from "react-icons/fa";

export const ProductForm = ({
  data,
  onSuccess,
}: {
  data?: Partial<Product>;
  onSuccess?: () => void;
}) => {
  const auth = useAtomValue(authAtom);
  const productCategories = useProductCategories();
  const { createNewProduct, updateProduct } = useProductMutations();
  const form = useForm<NewProductInput, unknown, NewProductOutput>({
    defaultValues: getProductDefaultValues({
      ...data,
      merchant: auth?.merchant,
    }),
    resolver: zodResolver(newProductSchema),
  });

  const selectedCategoryId = form.watch("category")[0];
  const price = Number(form.watch("price")) || 0;
  const inventory = Number(form.watch("inventory")) || 0;

  const { getSubCategories, createSubCategory } =
    useSubCategoryQueries(selectedCategoryId);

  const handleAddSubCategory = (name: string) => {
    const loadingToastId = toast.loading(`Creating subcategory "${name}"...`);

    createSubCategory.mutate(
      { name, icon: "" },
      {
        onSuccess: (data) => {
          toast.dismiss(loadingToastId);
          const newSubCategoryId = data?.data?._id || null;

          // Auto-select the newly created subcategory
          if (newSubCategoryId) {
            form.setValue("sub_category", [newSubCategoryId]);
          }
        },
        onError: (error) => {
          toast.dismiss(loadingToastId);
          toast.error(
            `Failed to create subcategory: ${error?.message || "Unknown error"}`
          );
        },
      }
    );
  };

  const handleSubmit = (values: NewProductOutput) => {
    if (data) {
      const updatePayload = findDifferences(
        values,
        form.formState.defaultValues
      );

      if (!isEmpty(updatePayload)) {
        updateProduct.mutateAsync(
          { ...values, id: data?._id || "" },
          { onSuccess }
        );
      }
    } else {
      createNewProduct.mutate(values, { onSuccess });
    }
  };

  const productCategoryOptions =
    productCategories?.data?.categories?.map((item: any) => ({
      ...item,
      label: item.name,
      value: item._id,
      render: () => {
        return (
          <div className="flex gap-4 justify-between">
            {item.name}
            <CategoryAction
              categoryId={item._id}
              render={({ openMenu }) => (
                <button
                  type="button"
                  className="hover:bg-gray-50 p-2 rounded-md"
                  onClick={(e) => {
                    e.stopPropagation();
                    openMenu();
                  }}
                >
                  <FaEllipsisV />
                </button>
              )}
            />
          </div>
        );
      },
    })) || [];

  const subCategoryOptions =
    getSubCategories.data?.sub_categories.map((item: any) => ({
      label: item.name,
      value: item._id,
      render: () => (
        <div className="flex gap-4 justify-between">
          {item.name}
          <CategoryAction
            categoryId={form.getValues("category")[0]}
            subCategoryId={item._id}
            render={({ openMenu }) => (
              <button
                type="button"
                className="hover:bg-gray-50 p-2 rounded-md"
                onClick={(e) => {
                  e.stopPropagation();
                  openMenu();
                }}
              >
                <FaEllipsisV />
              </button>
            )}
          />
        </div>
      ),
    })) || [];

  return (
    <div>
      <form
        onSubmit={form.handleSubmit(handleSubmit)}
        className="flex flex-col gap-4"
      >
        <Controller
          name="image"
          control={form.control}
          render={({ field }) => (
            <ImageUploader
              className="mb-4 rounded-lg bg-gray-100"
              apiImage={field.value}
              onBase64Change={field.onChange}
              width={200}
              height={200}
            />
          )}
        />

        <div className="space-y-1">
          <Controller
            name="category"
            control={form.control}
            render={({ field, fieldState }) => (
              <Select
                options={productCategoryOptions}
                onSelect={(option) => {
                  field.onChange([option.value]);
                  form.setValue("sub_category", []);
                }}
                value={field.value[0] || ""}
                label="Select Parent Category *"
                placeholder="e.g. Food Processing & Packaging"
                name="category"
                error={fieldState.error?.message}
              />
            )}
          />

          {productCategories?.data?.categories?.length === 0 && (
            <p className="text-xs text-amber-600 px-1 mt-1">
              No parent categories available. Please add a parent category first
              using the "+ Add Parent Category" button above.
            </p>
          )}
        </div>

        {selectedCategoryId && (
          <Controller
            name="sub_category"
            control={form.control}
            render={({ field, fieldState }) => (
              <SelectWithAddNew
                name="sub_category"
                placeholder="Select or add new subcategory"
                label="Product Sub Category"
                options={subCategoryOptions}
                value={field.value[0] || ""}
                onSelect={(option) => field.onChange([option.value])}
                onAddNew={handleAddSubCategory}
                isLoading={getSubCategories.isLoading}
                isCreating={createSubCategory.isPending}
                error={fieldState.error?.message}
              />
            )}
          />
        )}
        <Controller
          name="name"
          control={form.control}
          render={({ field, fieldState }) => (
            <PrimaryInput
              placeholder="e.g. Pineapple Coated Pizza"
              label="Product Name *"
              {...field}
              error={fieldState.error?.message}
            />
          )}
        />
        <Controller
          name="description"
          control={form.control}
          render={({ field, fieldState }) => (
            <PrimaryInput
              placeholder="e.g. Pineapple Coated Pizza"
              label="Product Description *"
              {...field}
              onChange={field.onChange}
              error={fieldState.error?.message}
            />
          )}
        />
        <Controller
          name="inventory"
          control={form.control}
          render={({ field, fieldState }) => (
            <PrimaryInput
              placeholder="e.g. 100 Cartons"
              label="Stock quantity (Number of stock available) *"
              type="number"
              {...field}
              error={fieldState.error?.message}
            />
          )}
        />
        <Controller
          name="unit_of_measure"
          control={form.control}
          render={({ field, fieldState }) => (
            <PrimaryInput
              placeholder="e.g. carton, litre or kg"
              label="Stock Metric Unit (e.g. Cartons, KG) *"
              {...field}
              error={fieldState.error?.message}
            />
          )}
        />
        <Controller
          name="cost_price"
          control={form.control}
          render={({ field, fieldState }) => (
            <PrimaryInput
              placeholder="e.g. NGN 300 per portion"
              label="Cost/Base Price"
              type="number"
              {...field}
              error={fieldState.error?.message}
            />
          )}
        />
        <Controller
          name="price"
          control={form.control}
          render={({ field, fieldState }) => (
            <PrimaryInput
              placeholder="NGN 300 per portion"
              label="Selling Price per unit *"
              type="number"
              {...field}
              onChange={(e) => {
                field.onChange(e.target.value);
                console.log(e.target.value);
              }}
              error={fieldState.error?.message}
            />
          )}
        />
        <Controller
          name="discount"
          control={form.control}
          render={({ field, fieldState }) => (
            <PrimaryInput
              placeholder="0 - 100"
              label="Discount (in percentage)"
              type="number"
              {...field}
              error={fieldState.error?.message}
            />
          )}
        />
        <Controller
          name="availability"
          control={form.control}
          render={({ field, fieldState }) => (
            <FormControl>
              <label
                id="product-discount"
                className="font-medium text-base text-neutral-800"
              >
                Is this product available
              </label>
              <RadioGroup aria-labelledby="product-discount" row {...field}>
                <FormControlLabel value="yes" control={<Radio />} label="Yes" />
                <FormControlLabel value="no" control={<Radio />} label="No" />
              </RadioGroup>
              {fieldState.error && (
                <p className="text-red-500">{fieldState.error.message}</p>
              )}
            </FormControl>
          )}
        />

        <PrimaryInput
          placeholder="Automatically calculated"
          label="Total Expected Revenue"
          type="number"
          value={price * inventory}
          disabled={true}
        />

        <div className="flex justify-end items-center gap-4 mt-[20px]">
          {/* <button
            type="button"
            onClick={handleClose}
            className="text-neutral-800 text-[16px] font-medium leading-[24px]"
          >
            Cancel
          </button> */}
          <PrimaryButton
            type="submit"
            disabled={createNewProduct?.isPending || updateProduct?.isPending}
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
    </div>
  );
};

export const NewCategoryForm = ({
  handleDrawerClose,
}: {
  handleDrawerClose: () => void;
}) => {
  const { newProductCategory } = useProductMutations();
  const { data } = useGetUniversalCategories();

  const form = useForm<NewCategory>({
    defaultValues: { tax_category_id: "" },
    resolver: zodResolver(newCategorySchema),
  });

  const handleSubmit = (values: NewCategory) => {
    newProductCategory.mutate(values);
    handleDrawerClose();
  };

  return (
    <form
      onSubmit={form.handleSubmit(handleSubmit)}
      className="flex flex-col gap-4"
    >
      <div className="bg-blue-50 p-3 rounded-md mb-2">
        <p className="text-sm text-blue-700">
          <strong>Note:</strong> You need to add a parent category before you
          can create products with it. This step creates the main category in
          your account that will be available for your products.
        </p>
      </div>
      <Controller
        name="tax_category_id"
        control={form.control}
        render={({ field, fieldState }) => (
          <Select
            options={
              data?.categories?.map((item: { name: string; _id: string }) => ({
                label: item.name,
                value: item._id,
              })) ?? []
            }
            onSelect={(option) => field.onChange(option.value)}
            name={field.name}
            value={field.value}
            placeholder="Select parent category"
            label="Parent Category Name"
            searchable
            error={fieldState.error?.message}
          />
        )}
      />
      <div className="flex justify-end items-center gap-4 mt-[20px]">
        <button
          type="button"
          onClick={handleDrawerClose}
          className="text-neutral-800 text-[16px] font-medium leading-[24px]"
        >
          Cancel
        </button>
        <PrimaryButton type="submit" disabled={newProductCategory?.isPending}>
          {newProductCategory?.isPending ? <Spinner /> : "Save"}
        </PrimaryButton>
      </div>
    </form>
  );
};
