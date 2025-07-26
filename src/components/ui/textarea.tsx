import * as React from "react";

import { cn } from "@/lib/utils";
import { FormControl } from "./form";
import { getInputClassName } from "./input";

function Textarea({
  className,
  formControl,
  ...props
}: React.ComponentProps<"textarea"> & { formControl?: boolean }) {
  const textarea = (
    <textarea
      data-slot="textarea"
      className={getInputClassName({
        className: cn("h-32 py-2", className),
        placeholder: props.placeholder,
      })}
      {...props}
    />
  );

  return formControl ? <FormControl>{textarea}</FormControl> : textarea;
}

export { Textarea };
