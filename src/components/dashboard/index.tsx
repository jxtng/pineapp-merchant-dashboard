"use client";

import blackdollar from "@/src/assets/dashboardIcons/black-dollar.svg";
import LineChartlayout from "@/src/components/charts/lines/layout";
import { GridLinesChart } from "@/src/components/charts/lines/lines";
import DishLayout from "@/src/components/layouts/dishLayout";
import { ChairmanStatCard } from "@/src/components/statCards/card";
import { DishCard } from "@/src/components/statCards/dishCard";
import { dishMenuItems, statsValues } from "@/src/utils/mockdata";
export default function DashboardContent() {
  return (
    <>
      <article className="flex-col flex gap-3">
        <section className="sm:grid-cols-2 lg:grid-cols-3 lg:grid-flow-col lg:grid-cols-fr gap-4 flex-wrap grid">
          {/* stat card view */}
          {statsValues.map((values, i) => (
            <ChairmanStatCard
              key={i}
              color="bg-[#008B4D]"
              amount={values.amount}
              currency="₦"
              date={values.date}
              icon={blackdollar}
              styles="w-full h-[180px]"
              uData={values.uData}
              tag={values.tag}
              xLabels={values.xLabels}
              tagColor="text-[#fff]"
              amountColor="text-[#fff]"
              dateColor="text-[#fff]"
            />
          ))}

          {/* stat card view */}
        </section>
        <section className="grid grid-cols-1 my-3 md:grid-cols-2  gap-4">
          <DishLayout text="See All" title="Popular Dishes">
            {dishMenuItems.map((values, i) => (
              <DishCard
                status="In Stock"
                key={i}
                amount={values.amount}
                foodName={values.title}
                quantity={values.quantity}
              />
            ))}
          </DishLayout>
          <DishLayout text="See All" title="Popular Snacks">
            {dishMenuItems.map((values, i) => (
              <DishCard
                status="In Stock"
                key={i}
                amount={values.amount}
                foodName={values.title}
                quantity={values.quantity}
              />
            ))}
          </DishLayout>
        </section>
        <section>
          <LineChartlayout>
            <GridLinesChart />
          </LineChartlayout>
        </section>
      </article>
    </>
  );
}
