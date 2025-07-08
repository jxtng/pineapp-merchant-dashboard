import { z } from "zod/v4";

export const newProductSchema = z.object({
  name: z.string().min(1, "Product name is required"),
  description: z.string().min(1, "Product description is required"),
  merchant: z.string().min(1, "Product merchant is required"),
  unit_of_measure: z.string().optional(),
  sub_category: z.array(z.string()).transform((val) => val.filter(Boolean)),
  category: z.array(z.string()).min(1, "Product category is required"),
  image: z.string(),
  inventory: z
    .union([z.string().transform((arg) => Number(arg)), z.number()])
    .pipe(z.int().min(1, "Product inventory should be at least 1 or more")),
  price: z
    .union([z.string().transform((arg) => Number(arg)), z.number()])
    .pipe(
      z
        .number()
        .min(1, "Product price must be positive and greater than or equal to 1")
    ),
  cost_price: z
    .union([z.string().transform((arg) => Number(arg)), z.number()])
    .pipe(z.number().min(1, "Cost price must be at least 1 or more")),
  discount: z
    .union([z.string().transform((arg) => Number(arg)), z.number()])
    .pipe(
      z
        .number()
        .min(0, "Discount must be a positive number")
        .max(100, "Discount cannot be more than 100 percent")
    ),
  availability: z.union([z.stringbool(), z.boolean()]).default(true),
});

export const bulkProductsUploadSchema = z.object({
  products: z.array(
    z
      .object({
        ...newProductSchema.shape,
        image: z.preprocess((image) => {
          return image instanceof FileList ? image[0] : image;
        }, z.file().optional()),
      })

      .omit({ sub_category: true, merchant: true })
  ),
  fields: z.array(z.object({ value: z.string() })),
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
export type NewCategory = z.infer<typeof newCategorySchema>;
export interface Product extends NewProductOutput {
  _id: string;
}

export type BulkProductsUploadInput = z.input<typeof bulkProductsUploadSchema>;
export type BulkProductsUploadOutput = z.output<
  typeof bulkProductsUploadSchema
>;
export type ParsedCsvBulkProduct = {
  products: unknown[];
  fields: { value: string }[];
};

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

const transformCategory = (
  category: undefined | string | Array<{ _id: string } | string>
) =>
  category === undefined
    ? []
    : !Array.isArray(category)
    ? [category]
    : category.map((item) => (typeof item === "string" ? item : item?._id));

export const getProductDefaultValues = (
  data: Partial<NewProductOutput> = {}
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
    availability: !data?.availability ? "no" : "yes",
  };
};
