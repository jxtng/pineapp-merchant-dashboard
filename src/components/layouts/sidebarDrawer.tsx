import { classNames } from "@/src/utils/function";
import { Drawer } from "@mui/material";
import { useState } from "react";

type Props = {
  children?: React.ReactNode;
  defaultOpen?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  title?: string;
  renderTrigger?: (
    open: boolean,
    setOpen: (open: boolean) => void
  ) => React.ReactNode;
};

export function SidebarDrawer({
  children,
  title,
  open: controlledOpen,
  onOpenChange,
  defaultOpen = false,
  renderTrigger,
}: Props) {
  const [_open, _setOpen] = useState(defaultOpen);

  // Support for controlled component - ability to control component externally
  const open = controlledOpen ?? _open;
  const setOpen = (open: boolean) => {
    _setOpen(open);
    onOpenChange?.(open);
  };

  return (
    <>
      {renderTrigger?.(open, setOpen)}
      <Drawer anchor={"right"} open={open} onClose={() => setOpen(false)}>
        <aside className="relative transition-transform duration-700 w-full px-4 overflow-y-auto py-5 flex flex-col gap-4 h-screen">
          <div
            className={classNames(
              "flex flex-col items-center sticky -top-5 left-0 w-full z-10 bg-gray-50/80 backdrop-blur-2xl py-4 rounded-b-lg"
            )}
          >
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="absolute left-2 top-4 rounded-full items-center text-center size-8 bg-neutral-800 text-white"
            >
              {open ? ">" : "<"}
            </button>

            {title && (
              <p className="text-neutral-800 font-semibold text-2xl whitespace-nowrap text-center">
                {title}
              </p>
            )}
          </div>

          <div className="pt-6 px-2">{children}</div>
        </aside>
      </Drawer>
    </>
  );
}
