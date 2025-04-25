import { sidebarOptionAtom } from "@/src/store/uiAtoms";
import { Drawer } from "@mui/material";
import { useAtom } from "jotai";
import { ReactNode, useEffect, useState } from "react";

type Props = { children?: ReactNode; title?: string };

function SidebarOptions({ children, title }: Props) {
  const [openSidebar, setOpenSidebar] = useAtom(sidebarOptionAtom);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (openSidebar) {
      setTimeout(() => {
        setOpen(true);
      }, 500);
    }

    if (!openSidebar && open) {
      setTimeout(() => {
        setOpen(false);
      }, 500);
    }
  }, [openSidebar, open]);

  return (
    <Drawer
      anchor={"right"}
      open={openSidebar}
      onClose={() => setOpenSidebar(!openSidebar)}
    >
      <aside className="relative transition-transform duration-700 w-full px-6 overflow-y-auto py-5 flex flex-col gap-4 h-screen">
        <div className="flex flex-col items-center sticky top-0 left-0 w-full z-10 bg-white pt-5">
          <button
            type="button"
            onClick={() => setOpenSidebar(!openSidebar)}
            className="absolute top-4 left-2 rounded-full items-center text-center size-8 bg-black text-white"
          >
            {openSidebar ? ">" : "<"}
          </button>

          <p className="text-black font-semibold text-2xl whitespace-nowrap text-center">
            {title}
          </p>

          <hr className="bg-black mt-6 h-px w-full" />
        </div>

        <div className="pt-6">{children}</div>
      </aside>
    </Drawer>
  );
}

export default SidebarOptions;
