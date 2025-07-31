"use client";

import * as React from "react";

import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { Drawer, DrawerContent, DrawerTrigger } from "@/components/ui/drawer";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { useIsMobile } from "@/hooks/use-mobile";
import { FormControl } from "./form";
import { cn } from "@/lib/utils";
import { getInputClassName } from "./input";
import { FaChevronDown } from "react-icons/fa6";

type ComboboxContextProps = {
  value: string;
  setValue: (value: string) => void;
  open: boolean;
  setOpen: (open: boolean) => void;
  selectedLabel: React.ReactNode;
  setSelectedLabel: (label: React.ReactNode) => void;
  triggerWidth?: number;
  setTriggerWidth: (width: number) => void;
};
const ComboboxContext = React.createContext<ComboboxContextProps | null>(null);

const useCombobox = () => {
  const context = React.useContext(ComboboxContext);
  if (!context)
    throw new Error("Combobox context must be used within Combobox component");

  return context;
};

export function Combobox({
  children,
  open: controlledOpen,
  onOpenChange,
  value: controlledValue,
  onValueChange,
  ...props
}: React.ComponentProps<typeof Popover> &
  React.ComponentProps<typeof Drawer> & {
    value?: string;
    onValueChange?: (value: string) => void;
  }) {
  const [_open, _setOpen] = React.useState(false);
  const isMobile = useIsMobile();
  const [_value, _setValue] = React.useState("");
  const [selectedLabel, setSelectedLabel] =
    React.useState<React.ReactNode>(null);

  const open = controlledOpen ?? _open;
  const setOpen = (open: boolean) => {
    onOpenChange?.(open);
    _setOpen(open);
  };

  const value = controlledValue ?? _value;
  const setValue = (value: string) => {
    onValueChange?.(value);
    _setValue(value);
  };

  const [triggerWidth, setTriggerWidth] = React.useState<number>();

  const comboboxContextProps = {
    open,
    setOpen,
    value,
    setValue,
    selectedLabel,
    setSelectedLabel,
    triggerWidth,
    setTriggerWidth,
  };

  if (isMobile) {
    return (
      <ComboboxContext.Provider value={comboboxContextProps}>
        <Drawer open={open} onOpenChange={setOpen} {...props}>
          {children}
        </Drawer>
      </ComboboxContext.Provider>
    );
  }

  return (
    <ComboboxContext.Provider value={comboboxContextProps}>
      <Popover open={open} onOpenChange={setOpen} {...props}>
        {children}
      </Popover>
    </ComboboxContext.Provider>
  );
}

export function ComboboxTrigger({
  children,
  formControl,
  className,
  ...props
}: React.ComponentProps<typeof PopoverTrigger> &
  React.ComponentProps<typeof PopoverTrigger> & { formControl?: boolean }) {
  const isMobile = useIsMobile();
  const triggerRef = React.useRef<HTMLButtonElement>(null);
  const { setTriggerWidth, value } = useCombobox();

  React.useEffect(() => {
    if (!triggerRef.current) return;
    setTriggerWidth(triggerRef.current.clientWidth);

    const triggerWidthObserver = new ResizeObserver(([entry]) => {
      if (!entry || !(entry.target instanceof HTMLElement)) return;

      setTriggerWidth(entry.target.offsetWidth);
    });

    triggerWidthObserver.observe(triggerRef.current);
    return () => triggerWidthObserver.disconnect();
  });

  const trigger = isMobile ? (
    <DrawerTrigger
      ref={triggerRef}
      {...props}
      className={cn(getInputClassName({ placeholder: !value }), className)}
    >
      {children}
      <FaChevronDown className="ml-auto transition-transform data-[state='open']:rotate-180" />
    </DrawerTrigger>
  ) : (
    <PopoverTrigger
      ref={triggerRef}
      {...props}
      className={cn(getInputClassName({ placeholder: !value }), className)}
    >
      {children}
      <FaChevronDown className="ml-auto transition-transform data-[state='open']:rotate-180" />
    </PopoverTrigger>
  );

  return formControl ? <FormControl>{trigger}</FormControl> : trigger;
}

export function ComboboxValue({
  placeholder,
  className,
}: {
  placeholder?: string;
  className?: string;
}) {
  const { selectedLabel, value } = useCombobox();

  return (
    <span className={cn(className)}>{value ? selectedLabel : placeholder}</span>
  );
}

export function ComboboxContent({
  children,
  className,
  style,
  ...props
}: React.ComponentProps<typeof PopoverContent> &
  React.ComponentProps<typeof DrawerContent>) {
  const isMobile = useIsMobile();
  const { triggerWidth } = useCombobox();

  if (isMobile) {
    return (
      <DrawerContent
        className={className}
        style={{ width: triggerWidth, ...style }}
        {...props}
      >
        <div className="mt-4 border-t">
          <Command>
            <CommandInput placeholder="Search..." />
            <CommandList>{children}</CommandList>
          </Command>
        </div>
      </DrawerContent>
    );
  }

  return (
    <PopoverContent
      align="start"
      className={cn("w-full p-0", className)}
      style={{ width: triggerWidth, ...style }}
      {...props}
    >
      <Command className="flex flex-col gap-2 p-2">
        <CommandInput placeholder="Search..." />
        <CommandList>{children}</CommandList>
      </Command>
    </PopoverContent>
  );
}

export function ComboboxItem({
  value,
  children,
  className,
  ...props
}: React.ComponentProps<typeof CommandItem>) {
  const { setValue, setSelectedLabel, setOpen } = useCombobox();

  return (
    <CommandItem
      value={value}
      onSelect={(value) => {
        setValue(value);
        setSelectedLabel(children);
        setOpen(false);
      }}
      className={cn(getInputClassName(), "not-last:mb-2", className)}
      {...props}
    >
      {children}
    </CommandItem>
  );
}

export function ComboboxEmpty({
  children = "No results found.",
  ...props
}: React.ComponentProps<typeof CommandEmpty>) {
  return <CommandEmpty {...props}>{children}</CommandEmpty>;
}

export function ComboboxList({
  children,
  className,
  ...props
}: React.ComponentProps<typeof CommandList>) {
  return (
    <CommandList className={cn("min-w-30", className)} {...props}>
      {children}
    </CommandList>
  );
}
