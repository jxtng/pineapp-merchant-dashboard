"use client";

import { useState } from "react";
import { PrimaryButton } from "@/src/components/button/button";
import SidebarOptions from "@/src/components/layouts/sidebarOptions";
import { useAtomValue, useSetAtom } from "jotai";
import { sidebarOptionAtom } from "@/src/store/uiAtoms";

export default function ServiceCategoriesContent() {
  const [searchQuery, setSearchQuery] = useState("");
  const setOpensideBar = useSetAtom(sidebarOptionAtom);

  return (
    <article>
      <div className="flex max-md:flex-col md:items-center md:justify-between gap-8 mt-10">
        <div className="flex max-md:flex-col flex-1 md:items-center justify-between">
          <h1 className="text-2xl font-semibold">Service Categories</h1>
        </div>

        <div className="flex items-center gap-3 flex-1 justify-end">
          <input
            placeholder="Search categories..."
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="h-12 w-full md:max-w-lg px-3 rounded-[10px] border-primary/[26%] border bg-green-50/50 outline-none"
          />

          <PrimaryButton
            className="h-12 whitespace-nowrap max-w-60"
            onClick={() => setOpensideBar(true)}
          >
            Add New Category
          </PrimaryButton>
        </div>
      </div>

      {/* Add category list/grid here */}

      <SidebarOptions title="Add New Category">
        {/* Add new category form */}
      </SidebarOptions>
    </article>
  );
}
