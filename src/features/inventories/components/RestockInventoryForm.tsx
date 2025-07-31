import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import uploadImageIcon from "@/assets/dashboardIcons/uploadImageIcon.svg";
import {
  restockInventorySchema,
  Inventory,
  RestockInventoryInput,
  RestockInventory,
} from "../inventory.schema";
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { z } from "zod";
import Image from "next/image";
import { useInventoryMutations } from "../inventory.api";

type RestockInventoryFormProps = React.ComponentProps<typeof Sheet> & {
  data: Inventory;
};

export const RestockInventoryForm = ({
  data,
  children,
  ...props
}: RestockInventoryFormProps) => {
  const form = useForm<RestockInventoryInput, unknown, RestockInventory>({
    defaultValues: {
      productId: data._id || "",
      amount: "",
    },
    resolver: zodResolver(restockInventorySchema),
  });

  const { restockInventory } = useInventoryMutations();

  const handleSubmit = (values: RestockInventory) => {
    restockInventory.mutate(values);
  };

  return (
    <Sheet {...props}>
      <SheetTrigger asChild>{children}</SheetTrigger>
      <Form {...form}>
        <SheetContent>
          <form
            onSubmit={form.handleSubmit(handleSubmit)}
            className="flex flex-col overflow-y-auto wrap-break-word"
          >
            <SheetHeader>
              <SheetTitle>Restock Product</SheetTitle>
            </SheetHeader>

            <div className="flex flex-col gap-4 overflow-y-auto">
              {/* Product Image Placeholder */}
              <div className="relative h-48 w-full shrink-0">
                <Image
                  src={data.image || uploadImageIcon}
                  alt="Inventory Item Image"
                  className="mx-auto size-full object-contain"
                  fill
                />
              </div>

              {/* Product Name */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span>Product Name</span>
                  <div className="font-medium">{data.name}</div>
                </div>
                <div>
                  <span>Product ID</span>
                  <div className="font-medium">{data._id}</div>
                </div>
              </div>

              {/* Category and Subcategory */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span>Category</span>
                  <div className="font-medium">
                    {data?.category?.[0]?.name || "Electronics"}
                  </div>
                </div>
                <div>
                  <span>Subcategory</span>
                  <div className="font-medium">Smartphones</div>
                </div>
              </div>

              {/* Current Warehouse Quantity */}
              <div>
                <span>Current Warehouse Quantity</span>
                <div className="font-medium">500</div>
              </div>

              {/* Restock Amount */}
              <FormField
                control={form.control}
                name="amount"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Restock Amount</FormLabel>
                    <Input
                      {...field}
                      value={String(field.value)}
                      type="number"
                      placeholder="Enter number of units to restock into warehouse"
                      formControl
                    />
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <SheetFooter className="flex-row justify-end">
              <SheetClose asChild>
                <Button variant="primary-outline">Close</Button>
              </SheetClose>
              <Button
                isLoading={
                  restockInventory.isPending || form.formState.isSubmitting
                }
                type="submit"
              >
                Save and Restock
              </Button>
            </SheetFooter>
          </form>
        </SheetContent>
      </Form>
    </Sheet>
  );
};
