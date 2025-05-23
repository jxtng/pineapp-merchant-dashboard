"use client";

import React, { useState } from "react";
import { usePermissionRedirect } from "@/src/hooks/usePermissionRedirect";
import { PrimaryButton } from "@/src/components/button/button";
import { classNames } from "@/src/utils/function";
import Select from "@/src/components/select/select";
import Table from "@/src/components/table/Table";
import { useStaffPerformance } from "@/src/hooks/dashboardQueries/useStaffPerformance";
import { ratings } from "@/src/components/dashboard/staff/performance/rating";
import PerformanceTableAction from "@/src/components/dashboard/staff/performance/performanceTableAction";
import Link from "next/link";
import NotPermittedPage from "@/src/components/NotPermittedPage";

const months = [
  { label: "January", value: "January" },
  { label: "February", value: "February" },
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
        href={`/dashboard/staff/performance/${row._id}`}
        className="w-fit px-2 py-1 rounded flex justify-center items-center text-primary-light hover:underline text-sx tracking-wider"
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

export default function StaffPerformancePage() {
  const { hasPermission } = usePermissionRedirect();
  const hasAccess = hasPermission("/staff/performance");

  const [inputValue, setInputValue] = useState("");
  const [dueMonth, setDueMonth] = useState("");
  const [dueYear, setDueYear] = useState("");

  const { reviews } = useStaffPerformance();

  const filteredReviews = reviews.data?.filter((review: any) => {
    const search = inputValue.toLowerCase();

    const formatedEndDate = formatDate(review.review_end_date).toLowerCase();

    const searchFilter =
      !search ||
      review.staff.staff_id.toLowerCase().includes(search) ||
      review.staff.user.name.toLowerCase().includes(search) ||
      formatDate(review.review_start_date).toLowerCase().includes(search) ||
      formatedEndDate.includes(search) ||
      review.status.toLowerCase().includes(search);

    const dueFilter =
      (!dueMonth || formatedEndDate.includes(dueMonth.toLowerCase())) &&
      (!dueYear || formatedEndDate.includes(dueYear.toLowerCase()));

    return searchFilter && dueFilter;
  });

  if (!hasAccess) {
    return <NotPermittedPage />;
  }

  return (
    <article>
      <div className="w-full md:px-8 mx-auto flex gap-4 justify-between sm:h-12 xxl:h-[4.4063rem] overflow-hidden">
        <h1 className="text-2xl font-bold">Staff Performance Review</h1>
        <Link href="/dashboard/staff/performance/new">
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
            Due Month
            <Select
              name="date"
              placeholder="None"
              options={[{ label: "None", value: "" }].concat(months)}
              icon={true}
              onSelect={(option: { value: string }) =>
                setDueMonth(option.value)
              }
            />
          </div>
          <div className="w-fit flex items-center gap-4">
            Due Year
            <Select
              name="date"
              placeholder="None"
              options={[{ label: "None", value: "" }].concat(
                Array.from({ length: 10 }, (_, i) => ({
                  label: (new Date().getFullYear() - i).toString(),
                  value: (new Date().getFullYear() - i).toString(),
                }))
              )}
              icon={true}
              onSelect={(option: { value: string }) => setDueYear(option.value)}
            />
          </div>
          <input
            placeholder="Search..."
            type="search"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            className="h-12 grow md:max-w-96 px-3 rounded-[10px] border-primary/[26%] border bg-green-50/50 outline-none"
          />
        </div>
      </section>

      <Table
        columns={columns}
        data={filteredReviews}
        loading={reviews.isPending}
        headerClasses="bg-transparent text-neutral-800 border-b-2 border-current"
      />
    </article>
  );
}
