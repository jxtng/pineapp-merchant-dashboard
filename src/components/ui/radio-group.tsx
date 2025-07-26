"use client";

import * as React from "react";
import * as RadioGroupPrimitive from "@radix-ui/react-radio-group";

import { cn } from "@/lib/utils";
import { FaCircle, FaRegCircle } from "react-icons/fa6";
import { FormControl, FormDescription } from "./form";
import { Label as RadixLabel } from "@radix-ui/react-label";
import { FormLabel } from "@mui/material";
import { Label } from "./label";

function RadioGroup({
  className,
  formControl,
  ...props
}: React.ComponentProps<typeof RadioGroupPrimitive.Root> & {
  formControl?: boolean;
}) {
  const radioGroup = (
    <RadioGroupPrimitive.Root
      data-slot="radio-group"
      className={cn("grid gap-3", className)}
      {...props}
    />
  );

  return formControl ? <FormControl>{radioGroup}</FormControl> : radioGroup;
}

function RadioGroupItem({
  className,
  formControl,
  ...props
}: React.ComponentProps<typeof RadioGroupPrimitive.Item> & {
  formControl?: boolean;
}) {
  const radioGroupItem = (
    <RadioGroupPrimitive.Item
      data-slot="radio-group-item"
      className={cn(
        "aspect-square size-4 shrink-0 rounded-full border border-input text-primary shadow-xs transition-[color,box-shadow] outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:bg-input/30 dark:aria-invalid:ring-destructive/40",
        className,
      )}
      {...props}
    >
      <RadioGroupPrimitive.Indicator
        data-slot="radio-group-indicator"
        className="relative flex items-center justify-center"
      >
        <FaCircle className="absolute top-1/2 left-1/2 size-2 -translate-x-1/2 -translate-y-1/2 fill-primary text-primary" />
      </RadioGroupPrimitive.Indicator>
    </RadioGroupPrimitive.Item>
  );

  return formControl ? (
    <FormControl>{radioGroupItem}</FormControl>
  ) : (
    radioGroupItem
  );
}

type RadioProps = React.ComponentProps<typeof RadioGroupPrimitive.Item> & {
  label?: React.ReactNode;
  description?: React.ReactNode;
  formControl?: boolean;
  required?: boolean;
  classNames?: Partial<
    Record<"radio" | "label" | "root" | "description", string>
  >;
};

function Radio({
  formControl,
  label: _label,
  required,
  description: _description,
  classNames,
  ...props
}: RadioProps) {
  const ResolvedLabel = formControl ? FormLabel : Label;
  const label = (
    <ResolvedLabel className={cn(classNames?.label)} data-required={required}>
      {_label}
    </ResolvedLabel>
  );

  const description = formControl ? (
    <FormDescription className={cn(classNames?.description)}>
      {_description}
    </FormDescription>
  ) : (
    <div
      className={cn("text-sm text-muted-foreground", classNames?.description)}
    >
      {_description}
    </div>
  );

  return (
    <RadixLabel className="flex gap-2 rounded-md border p-2 has-[:checked]:border-primary has-[:checked]:bg-primary/10">
      <RadioGroupItem className={cn(classNames?.radio)} {...props} />
      <div>
        {label}
        {description}
      </div>
    </RadixLabel>
  );
}
export { RadioGroup, RadioGroupItem, Radio };
