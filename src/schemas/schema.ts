import { z } from "zod/v4";

export const optionalField = <T, K>(schema: z.ZodType<T, K>) =>
  z.transform((val) => (val === "" ? undefined : val)).pipe(schema.optional());
