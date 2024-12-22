"use client";

import blackdollar from "@/src/assets/dashboardIcons/black-dollar.svg";
import blackcard from "@/src/assets/dashboardIcons/black-card.svg";
import LineChartlayout from "@/src/components/charts/lines/layout";
import { GridLinesChart } from "@/src/components/charts/lines/lines";
import DishLayout from "@/src/components/layouts/dishLayout";
import { ChairmanStatCard } from "@/src/components/statCards/card";
import { DishCard } from "@/src/components/statCards/dishCard";
import useDashBoardQueries from "@/src/hooks/dashboardQueries/dashBoardQueries";
import { useState } from "react";
import Spinner from "../spinner";
import { useAtomValue } from "jotai";
import { businessNameAtom } from "@/src/store/uiAtoms";
import { useRouter } from "next/navigation";

export default function DashboardContent() {
  const [activeGraph, setActiveGraph] = useState("yearly");
  const merchantName = useAtomValue(businessNameAtom);

  const router = useRouter()

  const handleGenerateAnalytics = () => {
    router.push("/merchant/generateAnalytics");
  }

  const { statsValues, data, isLoading } = useDashBoardQueries();
  return (
    <>
      <h1 className="text-[25px] text-[#333333]font-[500] text-start leading-[37.5px] mb-6">
        {/* Hi! welcome to {merchantName} */}
      </h1>
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center space-x-2 w-[263px] h-[52px]">
          <select
            title="Select Date"
            id="date-select"
            defaultValue="today"
            className="border pr-32 border-[#008B4D] text-[#008B4D] rounded-md px-3 py-2 text-sm bg-white hover:bg-[#F6FFF9] transition duration-300"
          >
            <option value="today">Today</option>
            <option value="yesterday">Yesterday</option>
            <option value="last-week">Last Week</option>
            <option value="last-month">Last Month</option>
          </select>
        </div>
        <button className="border border-1px border-[#155127] text-[#155127] text-sm py-2 px-4 rounded-md  hover:bg-[#008B4D] hover:text-white transition duration-300"
          onClick={handleGenerateAnalytics}
        >
          Click to Generate AI Analytics
        </button>
      </div>
      <article className="flex-col flex gap-3">
        <section className="sm:grid-cols-2 lg:grid-cols-5 lg:grid-flow-col lg:grid-cols-fr gap-4 flex-wrap grid">
          {/* stat card view */}
          {statsValues.map((values, i) => (
            <ChairmanStatCard
              key={i}
              color={"bg-[#1C6B330D]"}
              amount={values.amount}
              //price={values.price}
              currency="₦"
              /* date={values.date} */
              icon={blackcard}
              uData={values.uData}
              tag={values.tag}
              xLabels={values.xLabels}
              tagColor="text-green"
              amountColor="text-[#333333]"
              dateColor="text-[#fff]"
              label={values.label}
              barColor="bg-[#333333]"
            />
          ))}
        </section>
        {/* Search input */}
        {/* Universal Search */}
        <div className="mt-6">
          <input
            type="text"
            placeholder="Universal search to quickly access products, orders, or staff details"
            className="w-full border border-[#008B4D80] bg-[#FFFFF0] rounded-md px-4 py-4 text-sm focus:outline-none transition duration-300"
          />
        </div>
        <section className="grid grid-cols-1 my-3 md:grid-cols-2  gap-4">
          <DishLayout text="See All" title="Popular Items/products" >
            {isLoading ? (
              <Spinner />
            ) : data?.latest?.length <= 0 ? (
              <p>No Latest product yet</p>
            ) : (
              data?.latest?.map((values: Record<string, any>, i: number) => (
                <DishCard
                  status="Available(In Stock)"
                  key={i}
                  amount={values?.amount}
                  price={values?.price}
                  foodName={values?.foodName}
                  name={values?.name}
                  quantity={values?.quantity}
                  image={values.image}
                />
              ))
            )}
          </DishLayout>
          <DishLayout text="See All" title="Out of Stock Product Items">
            {isLoading ? (
              <Spinner />
            ) : data?.trending?.length <= 0 ? (
              <p>No Trending product yet</p>
            ) : (
              data?.trending?.map((values: Record<string, any>, i: number) => (
                <DishCard
                  status="Out of Stock"
                  key={i}
                  amount={values?.amount}
                  price={values?.price}
                  foodName={values?.title}
                  name={values?.name}
                  quantity={values?.quantity}
                  image={values.image}
                />
              ))
            )}
          </DishLayout>
        </section>
        <section>
          <LineChartlayout
            activeGraph={activeGraph}
            setActiveGraph={setActiveGraph}
          >
            <GridLinesChart
              data={data?.overview}
              activeGraph={activeGraph}
              isLoading={isLoading}
            />
          </LineChartlayout>
        </section>
      </article>
    </>
  );
}
