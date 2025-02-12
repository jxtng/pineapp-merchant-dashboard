"use client";
import React, { useState } from "react";
import { PrimaryButton } from "@/src/components/button/button";
import { classNames } from "@/src/utils/function";
import Select from "@/src/components/select/select";
import Table from "@/src/components/table/Table";
import { useStaffPerformance } from "@/src/hooks/dashboardQueries/useStaffPerformance";
import { ratings } from "@/src/components/dashboard/staff/performance/rating";
import PerformanceTableAction from "@/src/components/dashboard/staff/performance/performanceTableAction";
import Link from "next/link";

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

const formatDate = (dateString: string) =>
  new Date(dateString).toLocaleString("en-US", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

const columns = [
  {
    Header: "Staff ID",
    accessor: "staff.staff_id",
  },
  {
    Header: "Staff Name",
    accessor: "staff.user.name",
  },
  {
    Header: "Start Date",
    accessor: "review_start_date",
    Cell: (row: any) => formatDate(row.review_start_date),
  },
  {
    Header: "Due Date",
    accessor: "review_end_date",
    Cell: (row: any) => formatDate(row.review_end_date),
  },
  {
    Header: "Performance Status",
    accessor: "status",
    Cell: (row: any) => (
      <div
        className={classNames(
          "w-fit px-2 py-1 rounded flex justify-center items-center text-white text-xs tracking-wider",
          ratings.find((status) => status.value === row.status)?.bg
        )}
      >
        {row.status.replace(/_/g, " ")}
      </div>
    ),
  },
  {
    Header: "View",
    accessor: "view",
    Cell: (row: any) => (
      <Link
        href={`/admin/staff/performance/${row._id}`}
        className="w-fit px-2 py-1 rounded flex justify-center items-center text-light-green hover:underline text-sx tracking-wider"
      >
        View
      </Link>
    ),
  },
  {
    Header: "Actions",
    accessor: "actions",
    Cell: (row: any) => (
      <div className="flex gap-1">
        <PerformanceTableAction row={row} />
      </div>
    ),
  },
];

const StaffPerformance = () => {
  const [inputValue, setInputValue] = useState("");
  const { reviews } = useStaffPerformance();

  const filteredReviews = reviews.data?.filter((review: any) => {
    const search = inputValue.toLowerCase();

    return (
      !search ||
      review.staff.staff_id.toLowerCase().includes(search) ||
      review.staff.user.name.toLowerCase().includes(search) ||
      formatDate(review.review_start_date).toLowerCase().includes(search) ||
      formatDate(review.review_end_date).toLowerCase().includes(search) ||
      review.status.toLowerCase().includes(search)
    );
  });

  return (
    <article>
      <div className="w-full md:px-8 mx-auto flex gap-4 justify-between sm:h-12 xxl:h-[4.4063rem] overflow-hidden">
        <h1 className="text-2xl font-bold">Staff Performance Review</h1>
        <Link href="/admin/staff/performance/new">
          <PrimaryButton className="h-12 whitespace-nowrap " width="w-fit">
            New Performance Review
          </PrimaryButton>
        </Link>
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
        data={filteredReviews}
        loading={reviews.isPending}
        headerClasses="bg-transparent text-black border-b-2 border-current"
      />
    </article>
  );
};

export default StaffPerformance;
