'use client';

import blackdollar from '@/src/assets/dashboardIcons/black-dollar.svg';
import LineChartlayout from '@/src/components/charts/lines/layout';
import { GridLinesChart } from '@/src/components/charts/lines/lines';
import DishLayout from '@/src/components/layouts/dishLayout';
import { ChairmanStatCard } from '@/src/components/statCards/card';
import { DishCard } from '@/src/components/statCards/dishCard';
import useDashBoardQueries from '@/src/hooks/dashboardQueries/dashBoardQueries';
import { useState } from 'react';
import Spinner from '../spinner';
import { useAtomValue } from 'jotai';
import { businessNameAtom } from '@/src/store/uiAtoms';
export default function DashboardContent() {
  const [activeGraph, setActiveGraph] = useState('monthly');
  const merchantName = useAtomValue(businessNameAtom);

  const { statsValues, data, isLoading } = useDashBoardQueries();
  return (
    <>
      <h1 className="text-[25px] text-[#333333]font-[500] text-start leading-[37.5px] mb-6">
        Hi! welcome to {merchantName}
      </h1>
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
          <DishLayout text="See All" title="Latest Products">
            {isLoading ? (
              <Spinner />
            ) : data?.latest?.length <= 0 ? (
              <p>No Latest product yet</p>
            ) : (
              data?.latest?.map((values: Record<string, any>, i: number) => (
                <DishCard
                  status="In Stock"
                  key={i}
                  amount={values?.amount}
                  foodName={values?.title}
                  quantity={values?.quantity}
                />
              ))
            )}
          </DishLayout>
          <DishLayout text="See All" title="Trending Products">
            {isLoading ? (
              <Spinner />
            ) : data?.trending?.length <= 0 ? (
              <p>No Trending product yet</p>
            ) : (
              data?.trending?.map((values: Record<string, any>, i: number) => (
                <DishCard
                  status="In Stock"
                  key={i}
                  amount={values?.amount}
                  foodName={values?.title}
                  quantity={values?.quantity}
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
