import { Button } from "@/components/ui/button";
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetClose,
  SheetHeader,
  SheetTitle,
  SheetFooter,
} from "@/components/ui/sheet";
import Select from "@/components/select/select";
import useProductMutations, {
  useGetUniversalCategories,
} from "@/features/products/product.api";
import {
  NewCategory,
  newCategorySchema,
} from "@/features/products/product.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useEffect, useState } from "react";

export const ProductCategoryForm = ({
  data,
  children,
  ...props
}: {
  data?: any;
} & React.ComponentProps<typeof Sheet>) => {
  const { newProductCategory } = useProductMutations();
  const productCategories = useGetUniversalCategories();
  const [open, setOpen] = useState(false);

  const form = useForm<NewCategory>({
    defaultValues: { tax_category_id: "" },
    resolver: zodResolver(newCategorySchema),
  });

  const handleSubmit = (values: NewCategory) => {
    newProductCategory.mutate(values, {
      onSuccess: () => {
        setOpen(false);
        form.reset();
      },
    });
  };

  useEffect(() => {
    if (!open) {
      form.reset();
    }
  }, [open, form]);

  const categoriesArray = Array.isArray(productCategories?.data?.categories)
    ? productCategories.data.categories
    : [];
  const categoryOptions = categoriesArray.map((category: any) => ({
    label: category.name,
    value: category._id,
    render: () => (
      <div className="flex items-center">
        <span>{category.name}</span>
      </div>
    ),
  }));

  return (
    <Sheet {...props} open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>{children}</SheetTrigger>
      <SheetContent>
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(handleSubmit)}
            className="flex h-full flex-col gap-4"
          >
            <SheetHeader>
              <SheetTitle>Add New Parent Category</SheetTitle>
            </SheetHeader>
            <div className="mt-2 rounded-md bg-blue-50 p-3">
              <p className="text-sm text-blue-700">
                <strong>Note:</strong> You need to add a parent category before
                you can create products with it. This step creates the main
                category in your account that will be available for your
                products.
              </p>
            </div>
            <FormField
              name="tax_category_id"
              control={form.control}
              render={({ field }) => (
                <FormItem className="mb-auto">
                  <FormLabel>Parent Category Name</FormLabel>
                  <Select
                    variant="coloured"
                    placeholder={
                      productCategories.isLoading
                        ? "Loading categories..."
                        : "Select a category..."
                    }
                    options={categoryOptions}
                    name="tax_category_id"
                    buttonClasses="w-full"
                    searchable={true}
                    searchPlaceholder="Search categories..."
                    disabled={productCategories.isLoading}
                    onSelect={(option) => {
                      field.onChange(option.value);
                    }}
                    value={field.value}
                  />
                  <FormMessage />
                  {productCategories.isError && (
                    <p className="text-sm text-red-500">
                      Failed to load categories. Please try again.
                    </p>
                  )}
                </FormItem>
              )}
            />
            <SheetFooter className="mt-auto flex-row items-center justify-end gap-4">
              <SheetClose asChild>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    form.reset();
                  }}
                >
                  Cancel
                </Button>
              </SheetClose>
              <Button
                type="submit"
                isLoading={newProductCategory?.isPending}
                disabled={
                  !form.watch("tax_category_id") || productCategories.isLoading
                }
              >
                Save
              </Button>
            </SheetFooter>
          </form>
        </Form>
      </SheetContent>
    </Sheet>
  );
};
