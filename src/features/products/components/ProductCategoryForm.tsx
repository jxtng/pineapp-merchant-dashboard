import { Button } from "@/components/ui/button";
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetClose,
  SheetHeader,
  SheetTitle,
  SheetFooter,
} from "@/components/ui/sheet";
import useProductMutations, {
  useGetUniversalCategories,
} from "@/features/products/product.api";
import {
  NewCategory,
  newCategorySchema,
} from "@/features/products/product.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

export const ProductCategoryForm = ({
  data,
  children,
  ...props
}: {
  data?: any;
} & React.ComponentProps<typeof Sheet>) => {
  const { newProductCategory } = useProductMutations();
  const productCategories = useGetUniversalCategories();

  const form = useForm<NewCategory>({
    defaultValues: { tax_category_id: "" },
    resolver: zodResolver(newCategorySchema),
  });

  const handleSubmit = (values: NewCategory) => {
    newProductCategory.mutate(values);
  };

  return (
    <Sheet {...props}>
      <SheetTrigger asChild>{children}</SheetTrigger>
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(handleSubmit)}
          className="flex flex-col gap-4"
        >
          <SheetContent>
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
                  <Input {...field} formControl />
                  <FormMessage />
                </FormItem>
              )}
            />
            <SheetFooter className="flex-row items-center justify-end gap-4">
              <SheetClose asChild>
                <Button type="button" variant="outline">
                  Cancel
                </Button>
              </SheetClose>
              <Button type="submit" isLoading={newProductCategory?.isPending}>
                Save
              </Button>
            </SheetFooter>
          </SheetContent>
        </form>
      </Form>
    </Sheet>
  );
};
