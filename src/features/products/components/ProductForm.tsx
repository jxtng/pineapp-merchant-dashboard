"use client";
import {
  getProductDefaultValues,
  NewProductInput,
  NewProductOutput,
  newProductSchema,
  Product,
} from "@/features/products/product.schema";
import { authAtom } from "@/store/authAtoms";
import { useAtomValue } from "jotai";
import { Controller, useForm } from "react-hook-form";
import ImageUploader from "../../../components/imageUpload/imageUpload";
import useProductMutations, {
  useProductCategories,
} from "@/features/products/product.api";
import SelectWithAddNew from "../../../components/select/SelectWithAddNew";
import toast from "react-hot-toast";
import useSubCategoryQueries from "@/hooks/dashboardQueries/useSubCategoryQueries";
import { PrimaryInput } from "../../../components/inputs/input";
import { zodResolver } from "@hookform/resolvers/zod";
import { findDifferences } from "@/lib/utils";
import { isEmpty } from "lodash";
import {
  FormControl,
  FormControlLabel,
  FormLabel,
  Radio,
  RadioGroup,
} from "@mui/material";
import { CategoryAction } from "../../../components/dashboard/products/CategoryActions";
import { FaEllipsisV } from "react-icons/fa";
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetClose,
  SheetFooter,
} from "../../../components/ui/sheet";
import { Button } from "../../../components/ui/button";
import { Form, FormField, FormItem, FormMessage } from "@/components/ui/form";
import {
  Combobox,
  ComboboxContent,
  ComboboxItem,
  ComboboxTrigger,
  ComboboxValue,
} from "@/components/ui/combobox";
import { Input } from "@/components/ui/input";

export const ProductForm = ({
  data,
  children,
}: {
  data?: Partial<Product>;
} & React.ComponentProps<typeof Sheet>) => {
  const auth = useAtomValue(authAtom);
  const productCategories = useProductCategories();
  const { createNewProduct, updateProduct } = useProductMutations();
  const form = useForm<NewProductInput, unknown, NewProductOutput>({
    defaultValues: getProductDefaultValues({
      ...data,
      sub_category: data?.sub_category?.map((cat) => cat._id) ?? [],
      category: data?.category?.map((cat) => cat._id) ?? [],
      merchant: auth?.merchant,
    }),
    resolver: zodResolver(newProductSchema),
  });

  const selectedCategoryId = form.watch("category")?.[0];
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
            `Failed to create subcategory: ${error?.message || "Unknown error"}`,
          );
        },
      },
    );
  };

  const handleSubmit = (values: NewProductOutput) => {
    if (data) {
      const updatePayload = findDifferences(
        values,
        form.formState.defaultValues,
      );

      if (!isEmpty(updatePayload)) {
        updateProduct.mutateAsync({ ...values, id: data?._id || "" });
      }
    } else {
      createNewProduct.mutate(values);
    }
  };

  const productCategoryOptions =
    productCategories?.data?.categories?.map((item: any) => ({
      ...item,
      label: item.name,
      value: item._id,
      render: () => {
        return (
          <div className="flex justify-between gap-4">
            {item.name}
            <CategoryAction
              categoryId={item._id}
              render={({ openMenu }) => (
                <button
                  type="button"
                  className="rounded-md p-2 hover:bg-gray-50"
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
        <div className="flex justify-between gap-4">
          {item.name}
          <CategoryAction
            categoryId={form.getValues("category")[0]}
            subCategoryId={item._id}
            render={({ openMenu }) => (
              <button
                type="button"
                className="rounded-md p-2 hover:bg-gray-50"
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
    <Sheet>
      <SheetTrigger asChild>{children}</SheetTrigger>
      <SheetContent>
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(handleSubmit)}
            className="flex flex-col overflow-y-auto"
          >
            <SheetHeader>
              <SheetTitle>{data ? "Edit Product" : "Add Product"}</SheetTitle>
            </SheetHeader>
            <div className="flex flex-col gap-4 overflow-y-auto">
              <Controller
                name="image"
                control={form.control}
                render={({ field }) => (
                  <ImageUploader
                    className="mx-auto mb-4 h-48 w-full rounded-lg bg-gray-100"
                    apiImage={field.value}
                    onBase64Change={field.onChange}
                    width={200}
                    height={500}
                  />
                )}
              />
              <div className="space-y-1">
                <FormField
                  name="category"
                  // control={form.control}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel data-required>
                        Select Parent Category
                      </FormLabel>
                      <Combobox
                        value={field.value}
                        onValueChange={(value) => {
                          field.onChange(value);
                          form.setValue("sub_category", []);
                        }}
                      >
                        <ComboboxTrigger className="border" formControl>
                          <ComboboxValue placeholder="e.g. Food Processing & Packaging" />
                        </ComboboxTrigger>
                        <ComboboxContent>
                          {productCategories?.data?.categories.map(
                            (category) => (
                              <ComboboxItem
                                value={category._id}
                                key={category._id}
                              >
                                {category.name}
                              </ComboboxItem>
                            ),
                          )}
                        </ComboboxContent>
                      </Combobox>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                {productCategories?.data?.categories?.length === 0 && (
                  <p className="mt-1 px-1 text-xs text-amber-600">
                    No parent categories available. Please add a parent category
                    first using the "+ Add Parent Category" button above.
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
                  <FormItem>
                    <FormLabel data-required>Product Description</FormLabel>
                    <Input
                      {...field}
                      placeholder="e.g. Pineapple Coated Pizza"
                      formControl
                    />
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                name="inventory"
                // control={form.control}
                render={({ field, fieldState }) => (
                  <FormItem>
                    <FormLabel data-required>
                      Stock quantity (Number of stock available)
                    </FormLabel>
                    <Input
                      type="number"
                      {...field}
                      placeholder="e.g. 100 Cartons"
                      formControl
                    />
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                name="store_inventory"
                // control={form.control}
                render={({ field, fieldState }) => (
                  <FormItem>
                    <FormLabel data-required>
                      Store stock quantity (Number of stock in store)
                    </FormLabel>
                    <Input
                      type="number"
                      {...field}
                      placeholder="e.g. 100 Cartons"
                      formControl
                    />
                    <FormMessage />
                  </FormItem>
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
                      className="text-base font-medium text-neutral-800"
                    >
                      Is this product available
                    </label>
                    <RadioGroup
                      aria-labelledby="product-discount"
                      row
                      {...field}
                    >
                      <FormControlLabel
                        value="yes"
                        control={<Radio />}
                        label="Yes"
                      />
                      <FormControlLabel
                        value="no"
                        control={<Radio />}
                        label="No"
                      />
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
            </div>
            <SheetFooter className="flex-row justify-end">
              <SheetClose asChild>
                <Button type="button" variant="primary-outline">
                  Close
                </Button>
              </SheetClose>
              <Button
                type="submit"
                isLoading={
                  createNewProduct?.isPending || updateProduct?.isPending
                }
              >
                {data ? "Update" : "Save"}
              </Button>
            </SheetFooter>
          </form>
        </Form>
      </SheetContent>
    </Sheet>
  );
};
