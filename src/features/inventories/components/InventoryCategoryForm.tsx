import ImageUploader from "@/components/imageUpload/imageUpload";
import { useInventoryCategoryMutations } from "@/features/inventories/inventory.api";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import {
  InventoryCategory,
  NewInventoryCategory,
  newInventoryCategorySchema,
} from "../inventory.schema";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import React from "react";

type InventoryCategoryFormProps = React.ComponentProps<typeof Sheet> & {
  data?: InventoryCategory;
};

export const InventoryCategoryForm = ({
  data,
  children,
  ...props
}: InventoryCategoryFormProps) => {
  const { createInventoryCategory, updateInventoryCategory } =
    useInventoryCategoryMutations();

  const form = useForm({
    defaultValues: {
      name: data?.name ?? "",
      icon: data?.icon ?? "",
    },
    resolver: zodResolver(newInventoryCategorySchema),
  });

  const handleSubmit = (values: NewInventoryCategory) => {
    if (data) {
      updateInventoryCategory.mutate({ ...values, _id: data?._id });
    } else {
      createInventoryCategory.mutate(values);
    }
  };

  return (
    <Sheet {...props}>
      <SheetTrigger asChild>{children}</SheetTrigger>
      <SheetContent>
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(handleSubmit)}
            className="flex flex-col gap-2"
          >
            <FormField
              control={form.control}
              name="icon"
              render={({ field }) => (
                <ImageUploader
                  width={239}
                  height={273}
                  apiImage={field.value}
                  onBase64Change={field.onChange}
                />
              )}
            />
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel data-required>Category Name</FormLabel>
                  <Input placeholder="Enter category name" {...field} />
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="mt-10 flex items-center justify-end gap-6">
              <SheetClose asChild>
                <Button type="button" variant="primary-outline">
                  Cancel
                </Button>
              </SheetClose>
              <Button
                type="submit"
                isLoading={
                  createInventoryCategory?.isPending ||
                  updateInventoryCategory?.isPending
                }
              >
                {data ? "Update" : "Save"}
              </Button>
            </div>
          </form>
        </Form>
      </SheetContent>
    </Sheet>
  );
};
