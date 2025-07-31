import { z } from "zod";

// Reusable zod functions

export const coerceField = <T>(schema: z.ZodType<T>) => {
  const transformFunction = (value: string): unknown => {
    if (schema instanceof z.ZodNumber) return Number(value);
    if (schema instanceof z.ZodBoolean) return Boolean(value);
    if (schema instanceof z.ZodDate) return new Date(value);
    return value;
  };

  return z.string().transform(transformFunction).pipe(schema);
};

export const optionalField = <T, K>(
  schema: z.ZodType<T, K>,
  defaultValues: Array<unknown> = [""],
) => {
  return z.optional(
    z.transform((val) =>
      defaultValues.includes(val) ? undefined : val,
    ) as unknown as typeof schema,
  );
};

export type MetaPagination = {
  page: number;
  limit: number;
  total: number;
};
