import { z } from "zod";

export const newInventorySchema = z.object({
  name: z.string().min(1, "Name is required"),
  description: z.string().optional(),
  category: z.array(z.string()).optional(),
  image: z.string().optional(),
  image_key: z.string().optional(),
  sku: z.string().optional(),
  inventory: z.coerce
    .number()
    .min(0, "Inventory must be a non-negative number"),
  cost_price: z.coerce.number().min(0, "Price must be a non-negative number"),
  availability: z.boolean().optional(),
  perishable: z.boolean().optional(),
  unit_of_measure: z.string().optional(),
  expected_revenue: z.coerce
    .number()
    .min(0, "Expected revenue must be a non-negative number"),
  barcode: z.string().optional(),
  restock_threshold: z.coerce.number().min(0),
});

export const newInventoryCategorySchema = z.object({
  name: z.string().min(1, "Name is required"),
  icon: z.string().optional(),
});

export const inventoryFiltersSchema = z
  .object({
    page: z.coerce.number().int(),
    limit: z.coerce.number().int(),
    query: z.string(),
    category: z.string().describe("Inventory category ID"),
    availability: z.coerce.boolean(),
    barcode: z.string(),
  })
  .partial();

export const transferInventorySchema = z.object({
  productId: z.string().min(1, "Product ID is reuired"),
  type: z.enum(["NORMAL", "REVERSE"]),
  amount: z.coerce.number().gt(0, "Amount must be greater than 0"),
  note: z.string().min(1, "Note is required"),
});

export const restockInventorySchema = transferInventorySchema.pick({
  productId: true,
  amount: true,
});

export type NewInventory = z.infer<typeof newInventorySchema>;
export type NewInventoryInput = z.input<typeof newInventorySchema>;
export type NewInventoryCategory = z.infer<typeof newInventoryCategorySchema>;
export type NewInventoryCategoryInput = z.input<
  typeof newInventoryCategorySchema
>;
export type InventoryFilters = z.infer<typeof inventoryFiltersSchema>;
export type TransferInventoryInput = z.input<typeof transferInventorySchema>;
export type TransferInventory = z.infer<typeof transferInventorySchema>;
export type RestockInventoryInput = z.input<typeof restockInventorySchema>;
export type RestockInventory = z.infer<typeof restockInventorySchema>;

export interface Inventory extends Omit<NewInventory, "category"> {
  _id: string;
  category: { _id: string; name: string }[];
}

export interface InventoryMeta {
  total: number;
  page: number;
  limit: number;
}

export interface InventoryCategory {
  _id: string;
  name: string;
  icon: string;
  for: string;
  createdAt: string;
  updatedAt: string;
}
