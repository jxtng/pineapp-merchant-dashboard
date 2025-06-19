import { z } from "zod/v4";

type Primitive = string | number | boolean | bigint | symbol | null | undefined;

type FormikErrors<T> = {
  [K in keyof T]: T[K] extends Primitive ? string : FormikErrors<T[K]>;
} & {
  [K in keyof T as T[K] extends Primitive ? never : `_${string & K}`]: string;
};

function createFormikErrors<T>(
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
      createFormikErrors(subtree, nextParent, key);
    });
  }

  return parent as { form: FormikErrors<T>; _form?: string };
}

export const withZodSchema = <T>(schema: z.ZodSchema<T>) => {
  return (values: unknown) => {
    const result = schema.safeParse(values);
    if (result.success) return {};

    const errors = createFormikErrors<T>(z.treeifyError(result.error));
    return { ...errors.form, _form: "Check" };
  };
};
