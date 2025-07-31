import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import uploadImageIcon from "@/assets/dashboardIcons/uploadImageIcon.svg";
import {
  transferInventorySchema,
  TransferInventoryInput,
  TransferInventory,
  Inventory,
} from "../inventory.schema";
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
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
import Image from "next/image";
import { useInventoryMutations } from "../inventory.api";

type TransferInventoryFormProps = React.ComponentProps<typeof Sheet> & {
  data: Inventory;
};

export const TransferInventoryForm = ({
  data,
  children,
  ...props
}: TransferInventoryFormProps) => {
  const form = useForm<TransferInventoryInput, unknown, TransferInventory>({
    defaultValues: {
      productId: data?._id || "",
      type: "NORMAL",
      amount: 0,
      note: "",
    },
    resolver: zodResolver(transferInventorySchema),
  });

  const { transferInventory } = useInventoryMutations();

  const handleSubmit = (values: TransferInventory) => {
    transferInventory.mutate(values);
  };

  return (
    <Sheet {...props}>
      <SheetTrigger asChild>{children}</SheetTrigger>
      <Form {...form}>
        <SheetContent>
          <form
            onSubmit={form.handleSubmit(handleSubmit)}
            className="flex flex-col overflow-y-auto"
          >
            <SheetHeader>
              <SheetTitle>Transfer Products</SheetTitle>
            </SheetHeader>
            <div className="flex flex-col gap-6 overflow-y-auto pb-6">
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
                  <div className="mt-1 text-base font-medium text-gray-900">
                    {data.name}
                  </div>
                </div>
                <div>
                  <span>Product ID</span>
                  <div className="mt-1 text-base font-medium text-gray-900">
                    {data._id}
                  </div>
                </div>
              </div>

              <div>
                <span>Category</span>
                <div className="mt-1 font-medium">
                  {data.category.map((category) => category.name).join(", ")}
                </div>
              </div>

              {/* Current Quantities */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span>Current Display Quantity</span>
                  <div className="mt-1 font-medium">{data.inventory}</div>
                </div>
                <div>
                  <span>Expected Revenue</span>
                  <div className="mt-1 font-medium">
                    {data.expected_revenue.toLocaleString()}
                  </div>
                </div>
              </div>

              {/* Transfer Type */}
              <FormField
                control={form.control}
                name="type"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Transfer Type</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select the type of transfer you want to carry out" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="NORMAL">Normal Transfer</SelectItem>
                        <SelectItem value="REVERSE">
                          Reverse Transfer
                        </SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Transfer Amount */}
              <FormField
                control={form.control}
                name="amount"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Transfer Amount</FormLabel>
                    <Input
                      {...field}
                      value={String(field.value)}
                      type="number"
                      placeholder="Enter number of units to transfer from warehouse"
                      formControl
                    />
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Transfer Note */}
              <FormField
                control={form.control}
                name="note"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Transfer Note</FormLabel>
                    <Textarea
                      {...field}
                      placeholder="e.g., 'Restocked due to low shelf quantity'"
                      className="min-h-[100px]"
                      formControl
                    />
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <SheetFooter className="flex-row justify-end">
              <SheetClose asChild>
                <Button
                  type="button"
                  variant="primary-outline"
                  onClick={() => props.onOpenChange?.(false)}
                >
                  Close
                </Button>
              </SheetClose>

              <Button
                type="submit"
                isLoading={
                  form.formState.isSubmitting || transferInventory.isPending
                }
              >
                Save and Transfer
              </Button>
            </SheetFooter>
          </form>
        </SheetContent>
      </Form>
    </Sheet>
  );
};
