import { z } from "zod/v4";

export const optionalField = <T, K>(
  schema: z.ZodType<T, K>,
  defaultValues: Array<unknown> = [""]
) => {
  // return z
  //   .transform((val) => (defaultValues.includes(val) ? undefined : val))
  //   .pipe(schema.optional());
  return z.optional(
    z.transform((val) =>
      defaultValues.includes(val) ? undefined : val
    ) as unknown as typeof schema
  );
};
