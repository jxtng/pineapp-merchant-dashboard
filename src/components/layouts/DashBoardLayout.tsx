'use client';

import { sidebarAtom } from '@/src/store/uiAtoms';
import { useAtom, useAtomValue } from 'jotai';
import { ReactNode } from 'react';
import Header from './header';
import SideBar from './sideBar';
const DashBoardLayout = ({ children }: { children: ReactNode }) => {
  const [opensideBar] = useAtom(sidebarAtom);
  return (
    <div className="block w-full">
      <Header />

      <SideBar />
      <main
        className={`relative ${
          opensideBar
            ? 'px-[0.5rem]  '
            : 'pl-[6.25rem] pr-[1.25rem] md:pl-[7.5rem] '
        } lg:pl-[7.5rem]  lg:pr-[1.25rem]  xxl:pl-[12rem]  pt-[6.25rem] pb-10 h-screen overflow-x-hidden`}
      >
        {children}
      </main>
    </div>
  );
};

export default DashBoardLayout;
