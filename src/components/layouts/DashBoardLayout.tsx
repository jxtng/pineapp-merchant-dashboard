"use client";

import { ReactNode } from "react";
import Header from "./header";
import SideBar from "./sideBar";
const DashBoardLayout = ({
  children,
  routeLink,
}: {
  children: ReactNode;
  routeLink?: any;
}) => {
  return (
    <div>
      <Header />

      <SideBar  />
      <main className="relative pl-[6.25rem] md:pl-[7.5rem] xxl:pl-[12rem] pr-[1.25rem] pt-[6.25rem] pb-10 h-screen overflow-auto">
        {children}
      </main>
    </div>
  );
};

export default DashBoardLayout;
