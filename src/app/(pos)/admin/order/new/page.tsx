"use client";
import burga from "@/src/assets/dashboardIcons/burger.svg";
import chicken from "@/src/assets/dashboardIcons/chicken.svg";
import pizza from "@/src/assets/dashboardIcons/pizza.svg";
import { OrderLayout } from "@/src/components/layouts/orderLatout";
import {
  CustomerCartegoryCard,
  NewCartegoryCard,
  OrderTicket,
} from "@/src/components/statCards/orderCard";
import { useState } from "react";

type Props = {};

function NewOrderPage({}: Props) {
  const [filterOption, setFilterOption] = useState("All");
  const [searchKeyword, setSearchKeyword] = useState("");
  const orderChoices = [
    "All",
    "Appetizer & Starter",
    "Main Course",
    "Side Dishes",
    "Desert",
    "Drinks",
    "Beverages",
  ];
  return (
    <div>
      <OrderLayout
        newOrder={false}
        filterOption={filterOption}
        setFilterOption={setFilterOption}
        setSearchKeyword={setSearchKeyword}
        headerLink={orderChoices}
      >
        <div className="flex w-full lg:flex-row gap-y-4 flex-col">
          <div className="w-full  ">
            <div className="w-full gap-3 flex flex-wrap items-start ">
              {newOrder.map((items, i) => (
                <NewCartegoryCard
                  key={i}
                  icon={items.icon}
                  desc={items.desc}
                  name={items.name}
                  status={items.status}
                />
              ))}
            </div>
            <div className="mt-[50px]">
              <p className="font-[500] my-4 text-[25px] leading-[37.5px] text-[#333333]">
                Place Order for Customer
              </p>
              <div className="flex flex-wrap gap-3 items-start">
                {newOrder.map((items, i) => (
                  <CustomerCartegoryCard
                    key={i}
                    desc={items.desc}
                    name={items.name}
                  />
                ))}
              </div>
            </div>
          </div>

          <OrderTicket />
        </div>
      </OrderLayout>
    </div>
  );
}

export default NewOrderPage;

const newOrder = [
  { icon: chicken, desc: "20", name: "Chicken", status: false },
  { icon: burga, desc: "20", name: "burga", status: true },
  { icon: pizza, desc: "20", name: "pizza", status: true },
  { icon: pizza, desc: "20", name: "pizza", status: false },
  { icon: pizza, desc: "20", name: "pizza", status: false },
  { icon: pizza, desc: "20", name: "pizza", status: false },
  { icon: pizza, desc: "20", name: "pizza", status: false },
  { icon: pizza, desc: "20", name: "pizza", status: true },
  { icon: pizza, desc: "20", name: "pizza", status: false },
];
