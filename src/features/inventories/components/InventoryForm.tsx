"use client";
import uploadImageIcon from "@/assets/dashboardIcons/uploadImageIcon.svg";
import {
  useInventoryMutations,
  useInventoryCategories,
} from "@/features/inventories/inventory.api";
import { cn } from "@/lib/utils";
import ImageUploader from "../../../components/imageUpload/imageUpload";
import { useForm } from "react-hook-form";
import { getInventoryDefaultValues } from "./inventory.utils";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Inventory,
  NewInventory,
  NewInventoryInput,
  newInventorySchema,
} from "../inventory.schema";
import {
  Form,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Radio, RadioGroup } from "@/components/ui/radio-group";
import { Input, inputSizeClassName } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { FaNairaSign, FaRotate } from "react-icons/fa6";
import { Switch } from "@/components/ui/switch";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Combobox,
  ComboboxTrigger,
  ComboboxValue,
  ComboboxContent,
  ComboboxItem,
} from "@/components/ui/combobox";
import { Label } from "@/components/ui/label";
import { useState } from "react";

type InventoryFormProps = React.ComponentProps<typeof Sheet> & {
  data?: Inventory;
};

export const InventoryForm = ({
  data,
  children,
  open: controlledOpen,
  ...props
}: InventoryFormProps) => {
  const form = useForm<NewInventoryInput, unknown, NewInventory>({
    defaultValues: getInventoryDefaultValues(data),
    resolver: zodResolver(newInventorySchema),
  });
  const [_open, _setOpen] = useState(false);

  const inventoryCategories = useInventoryCategories();
  const { createNewInventory, updateInventory } = useInventoryMutations();

  const open = controlledOpen || _open;
  const onOpenChange = (open: boolean) => {
    _setOpen(open);
    props.onOpenChange?.(open);
  };

  const handleSubmit = (values: NewInventory) => {
    // Close form when submission is successful
    const onSuccess = () => onOpenChange(false);

    if (data) {
      updateInventory.mutate({ ...values, _id: data._id }, { onSuccess });
    } else {
      createNewInventory.mutate(values, { onSuccess });
    }
  };

  const estimatedRevenue =
    Number(form.watch("inventory")) * Number(form.watch("cost_price")) || 0;

  return (
    <Sheet {...props} open={open} onOpenChange={onOpenChange}>
      <SheetTrigger asChild>{children}</SheetTrigger>
      <SheetContent>
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(handleSubmit)}
            className="flex flex-col overflow-y-auto"
          >
            <SheetHeader>
              <SheetTitle>Add new item to inventory</SheetTitle>
            </SheetHeader>
            <div className="flex flex-col gap-6 overflow-y-auto">
              <FormField
                // control={form.control}
                name="type"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="mx-auto text-lg">
                      Select product type
                    </FormLabel>
                    <FormDescription className="text-center">
                      Choose whether the product is for sale or strictly for
                      storage purposes.
                    </FormDescription>
                    <RadioGroup className="flex gap-2" formControl>
                      <Radio
                        value="sale"
                        label="For sale"
                        description="Products that are stored and also sold to customers (e.g., groceries, electronics)."
                      />
                      <Radio
                        value="store"
                        label="For storehouse"
                        description="Products that are only stored for internal use (e.g., raw ingredients, spare parts)."
                      />
                    </RadioGroup>
                  </FormItem>
                )}
              />

              <div className="flex *:grow">
                <FormField
                  name="image"
                  control={form.control}
                  render={({ field }) => (
                    <ImageUploader
                      apiImage={field.value}
                      defaultIcon={uploadImageIcon}
                      onBase64Change={(base64String) => {
                        form.setValue("image", base64String);
                      }}
                      width={239}
                      height={273}
                    />
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel data-required>Product Name</FormLabel>
                    <Input {...field} formControl />
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel data-required>Product Description</FormLabel>
                    <Textarea {...field} formControl />
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                // control={form.control}
                disabled
                name="product_id"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Product ID</FormLabel>
                    <Input
                      {...field}
                      placeholder="Automatically generated"
                      formControl
                    />
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                disabled
                name="category"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Category</FormLabel>
                    <Combobox
                      value={field.value?.[0] ?? ""}
                      onValueChange={(value) => field.onChange([value])}
                    >
                      <ComboboxTrigger formControl>
                        <ComboboxValue placeholder="Select a category" />
                      </ComboboxTrigger>
                      <ComboboxContent>
                        {inventoryCategories.isPending ? (
                          <div
                            className={cn(
                              "flex items-center justify-center bg-muted text-muted-foreground",
                              inputSizeClassName,
                            )}
                          >
                            <Spinner size="sm" />
                          </div>
                        ) : inventoryCategories.error ? (
                          <div className="flex items-center justify-center gap-2 rounded p-4 text-destructive">
                            Error fetching categories.{" "}
                            <Button size="sm" variant="outline">
                              <FaRotate /> Retry
                            </Button>
                          </div>
                        ) : (
                          inventoryCategories.data?.map((category) => (
                            <ComboboxItem
                              key={category._id}
                              value={category._id}
                            >
                              {category.name}
                            </ComboboxItem>
                          ))
                        )}
                      </ComboboxContent>
                    </Combobox>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Shelf Quantity */}
              <FormField
                control={form.control}
                name="inventory"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel data-required>
                      Shelf Quantity (units currently on display)
                    </FormLabel>
                    <Input
                      type="number"
                      placeholder="Enter how many units are currently on display for sale"
                      {...field}
                      value={String(field.value)}
                      formControl
                    />
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Shelf Restock Threshold */}
              <FormField
                control={form.control}
                name="restock_threshold"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Shelf Restock Threshold</FormLabel>
                    <Input
                      type="number"
                      placeholder="Minimum shelf quantity before triggering restock alert"
                      {...field}
                      value={String(field.value)}
                      formControl
                    />
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Allow Automatic Restocking */}
              {/* <FormField
                control={form.control}
                name="allowAutoRestock"
                render={({ field }) => (
                  <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                    <div className="space-y-0.5">
                      <FormLabel>Allow automatic restocking?</FormLabel>
                      <FormDescription>
                        Automatically transfer stock from warehouse to shelf
                        when display quantity is low
                      </FormDescription>
                    </div>
                    <Switch
                      checked={field.value}
                      onCheckedChange={field.onChange}
                      formControl
                    />
                  </FormItem>
                )}
              /> */}

              {/* Auto-transfer Quantity */}
              {/* <FormField
                control={form.control}
                name="autoTransferQuantity"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Auto-transfer Quantity</FormLabel>
                    <Input
                      type="number"
                      placeholder="Enter number of units to auto-transfer from warehouse"
                      {...field}
                      formControl
                    />
                    <FormMessage />
                  </FormItem>
                )}
              /> */}

              {/* Unit of Measurement */}
              <FormField
                name="unit_of_measure"
                control={form.control}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Unit of Measurement</FormLabel>
                    <Input
                      placeholder="e.g., pieces, bags, packs, kg, liters, carton"
                      {...field}
                      formControl
                    />
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Selling Price */}
              {/* <FormField
                control={form.control}
                name="sellingPrice"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Selling Price (per unit)</FormLabel>
                    <Input
                      type="number"
                      step="0.01"
                      placeholder="0.00"
                      {...field}
                      formControl
                      icon={FaNairaSign}
                    />
                    <FormMessage />
                  </FormItem>
                )}
              /> */}

              {/* Cost Price */}
              <FormField
                name="cost_price"
                control={form.control}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel data-required>Cost Price (per unit)</FormLabel>
                    <Input
                      type="number"
                      placeholder="0.00"
                      {...field}
                      value={String(field.value)}
                      formControl
                      icon={FaNairaSign}
                    />
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Estimated Revenue */}
              <div className="space-y-2">
                <Label>Estimated Revenue (Selling Price * Quantity)</Label>
                <div className="text-sm text-gray-500">
                  ₦
                  {estimatedRevenue.toLocaleString("en-US", {
                    currencySign: "accounting",
                    currencyDisplay: "name",
                  })}{" "}
                  - Automatically Calculated
                </div>
              </div>
            </div>

            <SheetFooter className="flex gap-2 *:grow">
              <SheetClose asChild>
                <Button type="button" variant="primary-outline">
                  Cancel
                </Button>
              </SheetClose>
              <Button
                type="submit"
                isLoading={
                  form.formState.isSubmitting ||
                  createNewInventory.isPending ||
                  updateInventory.isPending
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
