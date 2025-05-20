"use client";

import LineChartlayout from "@/src/components/charts/lines/layout";
import { GridLinesChart } from "@/src/components/charts/lines/lines";
import DishLayout from "@/src/components/layouts/dishLayout";
import { DishCard } from "@/src/components/statCards/dishCard";
import useDashBoardQueries from "@/src/hooks/dashboardQueries/dashBoardQueries";
import { useState } from "react";
import Spinner from "../spinner";
import { useAtomValue } from "jotai";
import { businessNameAtom, routeNameAtom } from "@/src/store/uiAtoms";
import { useRouter } from "next/navigation";
import { DashboardCard } from "../statCards/dashboardCard";
import { PrimaryButton } from "../button/button";
import Link from "next/link";

export default function DashboardContent() {
  const [activeGraph, setActiveGraph] = useState("yearly");

  const { statsValues, data, isLoading } = useDashBoardQueries();

  return (
    <>
      {" "}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-0 mb-6">
        <PrimaryButton variant="transparent" size="sm" width="w-fit">
          <Link
            href={
              window.location.pathname.includes("merchant")
                ? "/merchant/generate-analytics"
                : "/admin/generate-analytics"
            }
          >
            Generate AI Analytics
          </Link>
        </PrimaryButton>

        <div className="flex flex-wrap gap-2">
          {window.location.pathname.includes("admin") && (
            <PrimaryButton size="sm" width="w-fit" variant="transparent">
              <Link href="/admin/products">Add Products</Link>
            </PrimaryButton>
          )}
          <PrimaryButton size="sm" width="w-fit">
            <Link
              href={
                window.location.pathname.includes("merchant")
                  ? "/merchant/order/new"
                  : "/admin/order/new"
              }
            >
              Take New Order
            </Link>
          </PrimaryButton>
        </div>
      </div>
      <article className="flex-col flex gap-3">
        <section className="flex gap-8 flex-wrap">
          {/* stat card view */}
          {statsValues.map((values, i) => (
            <DashboardCard
              key={i}
              title={values.tag}
              value={`₦${values.amount || 0}`}
              icon="/icons/cash-icon.svg"
              cta={values.label}
            />
          ))}
        </section>

        {/* Universal Search */}
        {/* <div className="mt-8">
          <input
            type="text"
            placeholder="Universal search to quickly access products, orders, or staff details"
            className="w-full border border-[#008B4D80] bg-green-50/50 rounded-md px-4 py-4 text-sm focus:outline-none transition duration-300"
          />
        </div> */}

        <section className="grid grid-cols-1 my-6 md:grid-cols-2  gap-4">
          <DishLayout text="" title="Latest Products">
            {isLoading ? (
              <Spinner />
            ) : data?.latest?.length <= 0 ? (
              <p>No Latest product yet</p>
            ) : (
              data?.latest?.map((values: Record<string, any>, i: number) => (
                <DishCard
                  status={
                    values?.availability && (values?.inventory ?? 0) > 10
                      ? "Available"
                      : (values?.inventory ?? 0) > 0
                      ? "Low Stock"
                      : "Out of Stock"
                  }
                  key={i}
                  price={values?.price}
                  name={values?.name}
                  image={values.image}
                  description={values?.description}
                />
              ))
            )}
          </DishLayout>

          <DishLayout text="" title="Trending Products">
            {isLoading ? (
              <Spinner />
            ) : data?.trending?.length <= 0 ? (
              <p>No Trending product yet</p>
            ) : (
              data?.trending?.map((values: Record<string, any>, i: number) => (
                <DishCard
                  status={
                    values?.availability && (values?.inventory ?? 0) > 10
                      ? "Available"
                      : (values?.inventory ?? 0) > 0
                      ? "Low Stock"
                      : "Out of Stock"
                  }
                  key={i}
                  price={values?.price}
                  name={values?.name}
                  image={values.image}
                  description={values?.description}
                />
              ))
            )}
          </DishLayout>
        </section>

        <section>
          <LineChartlayout
            activeGraph={activeGraph}
            setActiveGraph={setActiveGraph}
            data={data?.overview}
          >
            <GridLinesChart
              data={data?.overview}
              activeGraph={activeGraph}
              isLoading={isLoading}
              height={300}
            />
          </LineChartlayout>
        </section>
      </article>
    </>
  );
}
