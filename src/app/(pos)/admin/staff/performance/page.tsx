"use client";
import React, { useEffect, useState } from "react";
import { PrimaryButton } from "@/src/components/button/button";
import { classNames } from "@/src/utils/function";
import Select from "@/src/components/select/select";
import Table from "@/src/components/table/Table";
import { useStaffPerformance } from "@/src/hooks/dashboardQueries/useStaffPerformance";

const months = [
  { label: "January", value: "January" },
  { label: "Feburary", value: "Feburary" },
  { label: "March", value: "March" },
  { label: "April", value: "April" },
  { label: "May", value: "May" },
  { label: "June", value: "June" },
  { label: "July", value: "July" },
  { label: "August", value: "August" },
  { label: "September", value: "September" },
  { label: "October", value: "October" },
  { label: "November", value: "November" },
  { label: "December", value: "December" },
];

const columns = [];

const StaffPerformance = () => {
  const [inputValue, setInputValue] = useState("");
  const { getAllReview } = useStaffPerformance();

  console.log(getAllReview.data, getAllReview.isPending, getAllReview.error);

  return (
    <article>
      <div className="w-full md:px-8 mx-auto flex gap-4 justify-between sm:h-12 xxl:h-[4.4063rem] overflow-hidden">
        <h1 className="text-2xl font-bold">Staff Performance Review</h1>
        <PrimaryButton
          className="h-12 whitespace-nowrap "
          width="w-fit"
          // onClick={() => setOpensideBar(true)}
        >
          New Performance Review
        </PrimaryButton>
      </div>

      <section>
        <div className="flex items-center justify-end gap-4 flex-wrap md:items-center md:justify-between mt-10 md:px-8">
          <div className="today mr-auto">
            {new Date().toLocaleString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </div>
          <div className="w-fit flex items-center gap-4 ml-8">
            Month
            <Select
              name="date"
              placeholder={months[new Date().getMonth()].label}
              options={months}
              icon={true}
            />
          </div>
          <div className="w-fit flex items-center gap-4">
            Year
            <Select
              name="date"
              placeholder={new Date().getFullYear().toString()}
              options={Array.from({ length: 10 }, (_, i) => ({
                label: (new Date().getFullYear() - i).toString(),
                value: (new Date().getFullYear() - i).toString(),
              }))}
              icon={true}
            />
          </div>
          <input
            placeholder="Search Staff"
            type="search"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            className="h-12 grow md:max-w-96 px-3 rounded-[10px] border-[#008B4D]/[26%] border bg-[#FFFFF0] outline-none"
          />
        </div>
      </section>

      <Table
        columns={columns}
        data={[]}
        // handleRowSelect,
        // tbodyClasses,
        // headerClasses = "bg-green text-white",
        // tableClasses,
        // table_topMargin,
        // totalPages = 0,
        // page = 0,
        // setPage,
        // loading,
      />
    </article>
  );
};

export default StaffPerformance;
