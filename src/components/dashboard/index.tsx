"use client";

import LineChartlayout from "@/components/charts/lines/layout";
import { GridLinesChart } from "@/components/charts/lines/lines";
import DishLayout from "@/components/layouts/dishLayout";
import { DishCard } from "@/components/statCards/dishCard";
import useDashBoardQueries from "@/hooks/dashboardQueries/dashBoardQueries";
import { useState } from "react";
import LegacySpinner from "../spinner";
import { DashboardCard } from "../statCards/dashboardCard";
import Link from "next/link";
import { usePermissionRedirect } from "@/hooks/usePermissionRedirect";
import { Button } from "../ui/button";

export default function DashboardContent() {
  const [activeGraph, setActiveGraph] = useState("yearly");
  const { hasPermission } = usePermissionRedirect();
  const { statsValues, data, isLoading } = useDashBoardQueries();

  return (
    <>
      <div className="mb-6 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center sm:gap-0">
        {hasPermission("/analytics") && (
          <Button variant="primary-outline" size="sm" asChild>
            <Link href="/dashboard/generate-analytics">
              Generate AI Analytics
            </Link>
          </Button>
        )}

        <div className="flex flex-wrap gap-2">
          {hasPermission("/products") && (
            <Button size="sm" variant="primary-outline" asChild>
              <Link href="/dashboard/products">Add Products</Link>
            </Button>
          )}
          {hasPermission("/order") && (
            <Button size="sm" asChild>
              <Link href="/dashboard/order/new">Take New Order</Link>
            </Button>
          )}
        </div>
      </div>
      <article className="flex flex-col gap-3">
        <section className="flex flex-wrap gap-8">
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

        <section className="my-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          <DishLayout text="" title="Latest Products">
            {isLoading ? (
              <LegacySpinner />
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
              <LegacySpinner />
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
