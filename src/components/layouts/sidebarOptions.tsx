import { sidebarOptionAtom } from "@/src/store/uiAtoms";
import { classNames } from "@/src/utils/function";
import { Drawer } from "@mui/material";
import { useAtom } from "jotai";
import { ReactNode, useEffect, useState } from "react";

type Props = { children?: ReactNode; title?: string };

function SidebarOptions({ children, title }: Props) {
  const [openSidebar, setOpenSidebar] = useAtom(sidebarOptionAtom);

  const handleClose = () => {
    setOpenSidebar(false);
  };

  return (
    <Drawer anchor={"right"} open={openSidebar} onClose={handleClose}>
      <aside className="relative transition-transform duration-700 w-full px-6 overflow-y-auto py-5 flex flex-col gap-4 h-screen">
        <div
          className={classNames(
            "flex flex-col items-center sticky top-0 left-0 w-full z-10",
            title ? "bg-white" : ""
          )}
        >
          <button
            type="button"
            onClick={handleClose}
            className="absolute left-2 rounded-full items-center text-center size-8 bg-black text-white"
          >
            {openSidebar ? ">" : "<"}
          </button>

          {title && (
            <>
              <p className="text-black font-semibold text-2xl whitespace-nowrap text-center">
                {title}
              </p>
              <hr className="bg-black mt-6 h-px w-full" />
            </>
          )}
        </div>

        <div className="pt-6">{children}</div>
      </aside>
    </Drawer>
  );
}

export default SidebarOptions;
