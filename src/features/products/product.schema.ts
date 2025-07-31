import { z } from "zod/v4";
import { optionalField } from "../../schemas/schema";

export const newProductSchema = z.object({
  name: z.string().min(1, "Product name is required"),
  description: z.string().min(1, "Product description is required"),
  merchant: z.string().min(1, "Product merchant is required"),
  unit_of_measure: z.string(),
  sub_category: z
    .array(z.string())
    .transform((val) => val.filter(Boolean))
    .or(z.string().transform((val) => [val])),
  category: z.array(z.string()).or(z.string().transform((val) => [val])),
  image: z.string().optional(),
  inventory: z
    .union([z.string().transform((arg) => Number(arg)), z.number()])
    .pipe(z.int().min(0, "Product inventory is required")),
  price: z
    .union([z.string().transform((arg) => Number(arg)), z.number()])
    .pipe(z.number().min(0, "Product price is required to be positive")),
  cost_price: z
    .union([z.string().transform((arg) => Number(arg)), z.number()])
    .pipe(z.number()),
  discount: optionalField(
    z
      .union([z.string().transform((arg) => Number(arg)), z.number()])
      .pipe(
        z
          .number()
          .min(0, "Discount must be a positive number")
          .max(100, "Discount cannot be more than 100 percent"),
      ),
  ),
  availability: optionalField(z.union([z.stringbool(), z.boolean()])),
  rating: optionalField(
    z
      .union([z.number(), z.string().transform((arg) => Number(arg))])
      .pipe(z.int().min(0).max(5)),
  ),
  isActive: optionalField(z.union([z.boolean(), z.stringbool()])),
  quantity: z
    .union([z.string().transform((arg) => Number(arg)), z.number()])
    .pipe(z.number().min(0, "Product quantity is required to be positive")),

  restock_threshold: z.preprocess(
    (value) => value || undefined,
    z.coerce.number().min(0).optional(),
  ),
  store_inventory: z.preprocess(
    (value) => value || undefined,
    z.coerce.number().min(0).optional(),
  ),
  store_retock_threshold: z.preprocess(
    (value) => value || undefined,
    z.coerce.number().min(0).optional(),
  ),
  allow_auto_restock: z.coerce.boolean(),
});

export const bulkProductSchema = z.object({
  product_name: newProductSchema.shape.name,
  selling_price: newProductSchema.shape.price,
  ...newProductSchema.omit({
    merchant: true,
    name: true,
    price: true,
    sub_category: true,
  }).shape,
  category: z.string(),
  subcategory: z.string(),
});

export const bulkProductFields = Object.entries(bulkProductSchema.shape).map(
  ([field, schema]) => {
    const { success } = schema.safeParse(undefined);
    return { field: field, required: !success };
  },
);

export const bulkProductsUploadSchema = z.object({
  products: z.array(
    z
      .record(
        z.string(),
        z
          .union([z.string(), z.number(), z.array(z.string()), z.boolean()])
          .nullish(),
      )
      .transform((value, ctx) => {
        const { success, data, error } = bulkProductSchema.safeParse(value);
        if (!success) {
          ctx.issues.push(...error.issues);
          return z.NEVER;
        }
        return Object.fromEntries(
          Object.entries(data).filter(([_, val]) => val !== undefined),
        );
      }),
  ),
  fields: z.array(z.object({ value: z.string() })).check((ctx) => {
    for (const field of bulkProductFields) {
      if (!field.required) continue;

      const fieldExists = ctx.value.some((f) => f.value === field.field);
      if (!fieldExists) {
        ctx.issues.push({
          code: "custom",
          message: `Field ${field.field} is required`,
          input: undefined,
        });
      }
    }
  }),
  file: z.file().optional(),
});

export const newCategorySchema = z.object({
  tax_category_id: z
    .string()
    .min(2, "Category name is required to be 2 or more characters long")
    .max(30, "Category name cannot be more that 30 characters"),
  icon: z.string().optional(),
});

export type NewProductOutput = z.output<typeof newProductSchema>;
export type NewProductInput = z.input<typeof newProductSchema>;
export interface ProductUpdate extends NewProductOutput {
  id: string;
}
export type NewCategory = z.infer<typeof newCategorySchema>;
export type BulkProductsUploadInput = z.input<typeof bulkProductsUploadSchema>;
export type BulkProductsUploadOutput = z.output<
  typeof bulkProductsUploadSchema
>;

export interface Product {
  meta: {
    salesCount: number;
    viewCount: number;
  };
  restock_threshold: number;
  store_inventory: number;
  store_retock_threshold: number;
  allow_auto_restock: boolean;
  _id: string;
  name: string;
  description: string;
  category: Array<{ _id: string; name: string }>;
  sub_category: Array<{ _id: string; name: string }>;
  price: number;
  cost_price: number;
  availability: boolean;
  merchant: string;
  sku: string;
  inventory: number;
  unit_of_measure: string;
  isActive: boolean;
  variants: Array<unknown>;
  createdAt: string;
  updatedAt: string;
  __v: number;
  warehouse_transfers: Array<unknown>;
  warehouse_restock: Array<unknown>;
}

export interface ProductQueryParams {
  page?: number;
  limit?: number;
  query?: string;
  category?: string;
  availability?: boolean;
  barcode?: string;
}

export interface ProductCategory {
  _id: string;
  for: string;
  name: string;
  createdAt: string;
  updatedAt: string;
}

export type UniversalProductCategory = Pick<ProductCategory, "_id" | "name">;

const transformCategory = (
  category: undefined | string | Array<{ _id: string } | string>,
) =>
  category === undefined
    ? []
    : !Array.isArray(category)
      ? [category]
      : category.map((item) => (typeof item === "string" ? item : item?._id));

export const getProductDefaultValues = (
  data: Partial<NewProductOutput> = {},
) => {
  return {
    name: data?.name || "",
    description: data?.description || "",
    merchant: data?.merchant || "",
    inventory: String(data?.inventory || 0),
    category: transformCategory(data?.category),
    sub_category: transformCategory(data?.sub_category),
    unit_of_measure: data?.unit_of_measure || "",
    price: String(data?.price || 0),
    cost_price: String(data?.cost_price || 0),
    discount: String(data?.discount || 0),
    image: data?.image || "",
    availability: data?.availability ?? "yes",
    rating: String(data?.rating || 5),
    isActive: data?.isActive ?? "yes",
  };
};
