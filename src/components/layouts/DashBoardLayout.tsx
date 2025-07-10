"use client";

import Header from "./header";
import SideBar from "./sideBar";

const DashBoardLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="block w-full">
      <Header />
      <SideBar />
      <main className="relative lg:pl-32 lg:pr-6 xxl:pl-36 px-6 pt-28 pb-10 h-screen overflow-x-hidden">
        {children}
      </main>
    </div>
  );
};

export default DashBoardLayout;
