import { z } from "zod/v4";
import { optionalField } from "./schema";

const accountDetailsSchema = z.object({
  account_name: z.string().min(1, "Account name is required"),
  account_number: z.string().min(1, "Account number is required"),
  bank: z.object({
    name: z.string().min(1, "Bank is required"),
    code: z.string().min(1, "Bank code is required"),
  }),
});

const workPeriod = z.object({
  day_from: z.string().min(1, "Day from is required"),
  day_to: z.string().min(1, "Day to is required"),
  open_time: z.string().min(1, "Open time is required"),
  close_time: z.string().min(1, "Close time is required"),
});

const productSchema = z.object({
  name: z.string().min(1, "Product name is required"),
  description: z.string().min(1, "Product description is required"),
  category: z.string().min(1, "Product category is required"),
  quantity: z.coerce
    .number()
    .min(1, "Product quantity should be at least 1 or more"),
  unit_of_measure: optionalField(z.string()),
  price: z.coerce.number(),
  discount: z.coerce.number(),
});

const storeLocationSchema = z.object({
  name: optionalField(z.string()),
  state: z.string().min(1, "State is required"),
  lga: z.string().min(1, "LGA is required"),
  address: z.string().min(1, "Address is required"),
});

export const newMerchantSchema = z.object({
  name: z.string().min(1, "Name is required"),
  category: z.string().min(1, "Category is required"),
  store_locations: z.array(storeLocationSchema),
  location: z.string().min(1, "Business Location is required"),
  address: z.string().min(1, "Business Address is required"),
  esbn: optionalField(
    z.string().regex(/^[0-9]{3,15}$/, "ESBN must be 3-15 digits")
  ),
  cac: optionalField(
    z.string().regex(/^[0-9]{3,15}$/, "CAC must be 3-15 digits")
  ),
  tin: optionalField(
    z.string().regex(/^(?!-)(?!.*--)(?!.*-$)[0-9A-Za-z-]+$/, "Invalid TIN")
  ),
  nin: optionalField(z.string().min(1, "Business NIN is required")),
  bvn: optionalField(z.string().min(1, "Business BVN is required")),
  tin_category: z.string().min(1, "TIN Category is required"),
  number_of_staff: optionalField(z.string()),
  business_phone: z.string().min(1, "Business phone number is required"),
  phone_number: z.string().min(1, "Phone number is required"),
  business_owner_name: z.string().min(1, "Business owner name is required"),
  business_email: z.string().min(1, "Business email is required"),
  account_details: z
    .array(accountDetailsSchema)
    .min(1, "At least one set of account details is required"),
  work_period: workPeriod,
  takeout_fee: optionalField(
    z.coerce
      .number("Takeout fee must be a number")
      .min(1, "Takeout fee must be greater than or equal to 1"),
    ["", 0]
  ),
  products: z.array(productSchema),
});

export const merchantSchema = z
  .object({
    ...(Object.entries(newMerchantSchema.shape).reduce((acc, [key, value]) => {
      acc[key] = optionalField(value as ReturnType<typeof optionalField>);
      return acc;
    }, {} as Record<string, z.ZodType>) as typeof newMerchantSchema.shape),
    image: optionalField(z.string()),
    primary_color: optionalField(z.string()),
    secondary_color: optionalField(z.string()),
    website_url: optionalField(z.string()),
    facebook_url: optionalField(z.string()),
    instagram_url: optionalField(z.string()),
    twitter_url: optionalField(z.string()),
    tiktok_url: optionalField(z.string()),
  })
  .omit({ products: true });

export const newMerchantSchemaOne = newMerchantSchema.pick({
  name: true,
  business_owner_name: true,
  category: true,
  location: true,
  esbn: true,
  cac: true,
  tin: true,
  tin_category: true,
  business_phone: true,
  business_email: true,
  phone_number: true,
  address: true,
});

export const newMerchantSchemaTwo = newMerchantSchema.pick({
  account_details: true,
  work_period: true,
  // takeout_fee: true,
  nin: true,
  bvn: true,
  number_of_staff: true,
  products: true,
  store_locations: true,
});

export type NewMerchant = z.infer<typeof newMerchantSchema>;
export type NewMerchantOne = z.infer<typeof newMerchantSchemaOne>;
export type NewMerchantTwo = z.infer<typeof newMerchantSchemaTwo>;
export type Merchant = z.infer<typeof merchantSchema>;
