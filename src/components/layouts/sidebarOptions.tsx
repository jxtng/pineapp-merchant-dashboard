import { sidebarOptionAtom } from "@/src/store/uiAtoms";
import { useAtom } from "jotai";
import { ReactNode } from "react";

type Props = { children?: ReactNode; title?: string };

function SidebarOptions({ children, title }: Props) {
  const [opensideBar, setOpenSideBar] = useAtom(sidebarOptionAtom);

  return (
    <aside
      className={`fixed z-20 transition-transform duration-700
        ${opensideBar ? "translate-x-0" : "translate-x-full"}
        top-0 right-0 h-screen w-screen lg:w-[500px] px-2 xxl:px-[1.6875rem] bg-white rounded-bl-[1.875rem] rounded-tl-[1.875rem] overflow-y-auto py-[20%] lg:py-10 xxl:py-20 flex flex-col  gap-4`}
    >
      <div className="flex flex-col items-center relative h-[100px]">
        <button
          onClick={() => setOpenSideBar(!opensideBar)}
          className="absolute md:top-0 -top-12 left-2 w-[35.66px] rounded-full items-center text-center h-[35.66px] bg-[#333333] text-white font-[500]"
        >
          {opensideBar ? ">" : "<"}
        </button>
        <p className="text-[#333333] font-[500] text-[25px] leading-[28px] whitespace-nowrap text-center">
          {title}
        </p>
        <hr className="bg-[#333333] mt-5 h-[1px] w-full" />
      </div>
      {children}
    </aside>
  );
}

export default SidebarOptions;
