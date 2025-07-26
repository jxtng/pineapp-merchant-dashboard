import { z } from "zod/v4";

type Primitive = string | number | boolean | bigint | symbol | null | undefined;

export type FormikErrors<T> = {
  [K in keyof T]: T[K] extends Primitive ? string : FormikErrors<T[K]>;
} & {
  [K in keyof T as T[K] extends Primitive ? never : `_${string & K}`]: string;
};

function getFormikErrors<T>(
  tree: ReturnType<typeof z.treeifyError<T>>,
  parent: Record<string, unknown> = {},
  name: string = "form"
) {
  const hasProperties = "properties" in tree && tree.properties;
  const hasItems = "items" in tree && tree.items;

  const errorName = hasProperties || hasItems ? `_${name}` : name;
  if (tree.errors.length > 0) parent[errorName] = tree.errors.at(-1);

  const subtrees = hasProperties
    ? tree.properties
    : hasItems
      ? tree.items
      : null;

  if (subtrees) {
    const nextParent = {};
    parent[name] = nextParent;
    Object.entries(subtrees).forEach(([key, subtree]) => {
      if (!subtree) return;
      getFormikErrors(subtree, nextParent, key);
    });
  }

  return parent as { form: FormikErrors<T>; _form?: string };
}

export const withZodSchema = <T>(schema: z.ZodSchema<T>) => {
  return (values: unknown) => {
    const result = schema.safeParse(values);
    if (result.success) return {};

    const errors = getFormikErrors<T>(z.treeifyError(result.error));
    return { ...errors.form };
  };
};

export const getInitialValues = <T>(
  schema: z.ZodType<T>
): z.infer<typeof schema> => {
  type S = z.infer<typeof schema>;

  if (schema instanceof z.ZodBoolean) return false as S;
  if (schema instanceof z.ZodEnum) return Object.values(schema.enum)[0] as S;

  if (schema instanceof z.ZodArray) {
    const arrayIssues = schema.safeParse([]).error?.issues ?? [];
    const minCheck = arrayIssues.find((issue) => issue.code === "too_small");
    if (!minCheck) return [] as S;

    const minLength = Number(minCheck.minimum) - (minCheck.inclusive ? 0 : 1);
    return Array.from({ length: minLength }, () =>
      getInitialValues(schema.unwrap() as z.ZodType<T>)
    ) as S;
  }

  if (
    schema instanceof z.ZodOptional ||
    schema instanceof z.ZodDefault ||
    schema instanceof z.ZodNullable
  ) {
    return getInitialValues(schema.unwrap() as z.ZodType<T>);
  }

  if (schema instanceof z.ZodObject) {
    return Object.entries(schema.shape).reduce(
      (acc, [key, value]) => {
        acc[key] = getInitialValues(value);
        return acc;
      },
      {} as Record<string, unknown>
    ) as S;
  }

  if (schema instanceof z.ZodPipe) {
    if (
      schema.in instanceof z.ZodTransform &&
      schema.out instanceof z.ZodTransform
    ) {
      return "" as S;
    }

    let nestedSchema = schema.in;
    if (nestedSchema instanceof z.ZodTransform) nestedSchema = schema.out;
    return getInitialValues(nestedSchema as z.ZodType<T>);
  }

  return "" as S;
};

export const stripEmptyStrings = <T>(value: T): T => {
  if (value === null || value === undefined || value === "") {
    return undefined as T;
  }

  // Handle arrays
  if (Array.isArray(value)) {
    return value
      .map((item) => {
        if (item === null || item === undefined || item === "")
          return undefined;
        if (typeof item === "object" || typeof item !== null)
          return stripEmptyStrings(item);
        return item;
      })
      .filter((item) => item !== undefined) as T;
  }

  // Handle objects
  if (typeof value === "object" && value !== null) {
    const strippedValue: Record<string, unknown> = {};
    for (const [key, val] of Object.entries(value)) {
      if (val === null || val === undefined || val === "") {
        continue;
      }
      const stripped = stripEmptyStrings(val);
      if (stripped !== undefined) {
        strippedValue[key] = stripped;
      }
    }
    return strippedValue as T;
  }

  return value;
};
