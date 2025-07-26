import uploadImageIcon from "@/assets/dashboardIcons/uploadImageIcon.svg";
import {
  useInventoryMutations,
  useInventoryCategories,
} from "@/hooks/dashboardQueries/inventoryQueries";
import { cn } from "@/lib/utils";
import ImageUploader from "../../../components/imageUpload/imageUpload";
import { useForm } from "react-hook-form";
import { getInventoryDefaultValues } from "./utils";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Inventory,
  NewInventory,
  NewInventoryInput,
  newInventorySchema,
} from "../schema";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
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

type InventoryFormProps = React.ComponentProps<typeof Sheet> & {
  data?: Inventory;
};

export const InventoryForm = ({
  data,
  children,
  ...props
}: InventoryFormProps) => {
  const form = useForm<NewInventoryInput, unknown, NewInventory>({
    defaultValues: getInventoryDefaultValues(data),
    resolver: zodResolver(newInventorySchema),
  });

  const inventoryCategories = useInventoryCategories();
  const { createNewInventory, updateInventory } = useInventoryMutations();

  const handleSubmit = (values: NewInventory) => {
    if (data) {
      updateInventory.mutate({ ...values, _id: data._id });
    } else {
      createNewInventory.mutate(values);
    }
  };

  return (
    <Sheet {...props}>
      <SheetTrigger asChild>{children}</SheetTrigger>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleSubmit)}>
          <SheetContent>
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
                  control={form.control}
                  name="image"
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
                    <FormLabel>Product Name</FormLabel>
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
                    <FormLabel>Product Description</FormLabel>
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
                    <Select
                      value={field.value?.[0] ?? ""}
                      onValueChange={field.onChange}
                    >
                      <SelectTrigger formControl>
                        <SelectValue placeholder="Select a category" />
                      </SelectTrigger>
                      <SelectContent>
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
                            <SelectItem key={category._id} value={category._id}>
                              {category.name}
                            </SelectItem>
                          ))
                        )}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              {/* Shelf Quantity */}
              <FormField
                // control={form.control}
                name="shelfQuantity"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      Shelf Quantity (units currently on display)
                    </FormLabel>
                    <Input
                      type="number"
                      placeholder="Enter how many units are currently on display for sale"
                      {...field}
                      formControl
                    />
                    <FormMessage />
                  </FormItem>
                )}
              />
              {/* Shelf Restock Threshold */}
              <FormField
                // control={form.control}
                name="shelfRestockThreshold"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Shelf Restock Threshold</FormLabel>
                    <Input
                      type="number"
                      placeholder="Minimum shelf quantity before triggering restock alert"
                      {...field}
                      formControl
                    />
                    <FormMessage />
                  </FormItem>
                )}
              />
              {/* Allow Automatic Restocking */}
              <FormField
                // control={form.control}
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
              />
              {/* Auto-transfer Quantity */}
              <FormField
                // control={form.control}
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
              />
              {/* Storage Quantity */}
              <FormField
                // control={form.control}
                name="storageQuantity"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      Storage Quantity (units currently in storehouse)
                    </FormLabel>
                    <Input
                      type="number"
                      placeholder="Enter how many units are currently in storage"
                      {...field}
                      formControl
                    />
                    <FormMessage />
                  </FormItem>
                )}
              />
              {/* Storage Restock Threshold */}
              <FormField
                // control={form.control}
                name="storageRestockThreshold"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Storage Restock Threshold</FormLabel>
                    <Input
                      type="number"
                      placeholder="Minimum warehouse quantity before triggering restock alert"
                      {...field}
                      formControl
                    />
                    <FormMessage />
                  </FormItem>
                )}
              />
              {/* Unit of Measurement */}
              <FormField
                // control={form.control}
                name="unitOfMeasurement"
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
              <FormField
                // control={form.control}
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
              />
              {/* Cost Price */}
              <FormField
                // control={form.control}
                name="costPrice"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Cost Price (per unit)</FormLabel>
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
              />
              {/* Estimated Revenue */}
              <div className="space-y-2">
                <FormLabel>
                  Estimated Revenue (Selling Price * Quantity)
                </FormLabel>
                <div className="text-sm text-gray-500">
                  {/* ₦{estimatedRevenue.toFixed(2)} - Automatically Calculated */}
                </div>
              </div>
              {/* Total Inventory Cost */}
              <div className="space-y-2">
                <FormLabel>
                  Total Inventory Cost (Cost price × Quantity)
                </FormLabel>
                <div className="text-sm text-gray-500">
                  {/* ₦{totalInventoryCost.toFixed(2)} - Automatically Calculated */}
                </div>
              </div>
            </div>

            <SheetFooter className="flex gap-2 *:grow">
              <SheetClose asChild>
                <Button type="button" variant="primary-outline">
                  Cancel
                </Button>
              </SheetClose>
              <SheetClose asChild>
                <Button type="submit">Save</Button>
              </SheetClose>
            </SheetFooter>
          </SheetContent>
        </form>
      </Form>
    </Sheet>
  );
};
