"use client";
import { useAtom } from "jotai";
import { ReactNode } from "react";
import { sidebarAtom } from "@/src/store/uiAtoms";

import Header from "./header";
import SideBar from "./sideBar";

const DashBoardLayout = ({ children }: { children: ReactNode }) => {
  const [openSidebar] = useAtom(sidebarAtom);

  return (
    <div className="block w-full">
      <Header />

      <SideBar />
      <main
        className={`relative ${
          openSidebar ? "px-6" : "pl-24 pr-5"
        } lg:pl-28 lg:pr-6 xxl:pl-32 pt-28 pb-10 h-screen overflow-x-hidden`}
      >
        {children}
      </main>
    </div>
  );
};

export default DashBoardLayout;
