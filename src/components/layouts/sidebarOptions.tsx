import { sidebarOptionAtom } from "@/src/store/uiAtoms";
import { classNames } from "@/src/utils/function";
import { Drawer } from "@mui/material";
import { useAtom } from "jotai";
import { ReactNode, useEffect } from "react";

type Props = {
  children?: ReactNode;
  title?: string;
  onClose?: () => void; // Added onClose callback prop
};

function SidebarOptions({ children, title, onClose }: Props) {
  const [openSidebar, setOpenSidebar] = useAtom(sidebarOptionAtom);

  const handleClose = () => {
    setOpenSidebar(false);
    // Call the onClose callback if provided
    if (onClose) {
      onClose();
    }
  };

  // Effect to call onClose when sidebar is closed externally
  useEffect(() => {
    if (!openSidebar && onClose) {
      onClose();
    }
  }, [openSidebar, onClose]);

  return (
    <Drawer anchor={"right"} open={openSidebar} onClose={handleClose}>
      <aside className="relative transition-transform duration-700 w-full px-4 overflow-y-auto py-5 flex flex-col gap-4 h-screen">
        <div
          className={classNames(
            "flex flex-col items-center sticky -top-5 left-0 w-full z-10 bg-gray-50/80 backdrop-blur-2xl py-4 rounded-b-lg"
          )}
        >
          <button
            type="button"
            onClick={handleClose}
            className="absolute left-2 top-4 rounded-full items-center text-center size-8 bg-neutral-800 text-white"
          >
            {openSidebar ? ">" : "<"}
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
  );
}

export default SidebarOptions;
