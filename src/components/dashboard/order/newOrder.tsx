"use client";
import burga from "@/src/assets/dashboardIcons/burger.svg";
import chicken from "@/src/assets/dashboardIcons/chicken.svg";
import pizza from "@/src/assets/dashboardIcons/pizza.svg";
import { OrderLayout } from "@/src/components/layouts/orderLatout";
import {
  CustomerCartegoryCard,
  OrderTicket,
} from "@/src/components/statCards/orderCard";
import { useState } from "react";

type Props = {};

function NewOrder({}: Props) {
  const [filterOption, setFilterOption] = useState("All");
  const [searchKeyword, setSearchKeyword] = useState("");
  const [selectedItems, setSelectedItems] = useState<SelectedItem[]>([]);
  const orderChoices = [
    "All",
    "Appetizer & Starter",
    "Main Course",
    "Side Dishes",
    "Desert",
    "Drinks",
    "Beverages",
  ];
  const handleItemClick = (item: Item) => {
    setSelectedItems((prevItems) => {
      const existingItem = prevItems.find((i) => i.name === item.name);

      if (existingItem) {
        return prevItems.map((i) =>
          i.name === item.name
            ? { ...i, qty: i.qty + 1, price: i.price * (i.qty + 1) }
            : i
        );
      } else {
        return [...prevItems, { ...item, qty: 1 }];
      }
    });
  };

  const handleItemDecrement = (item: Item) => {
    setSelectedItems((prevItems) => {
      const existingItem = prevItems.find((i) => i.name === item.name);

      if (existingItem && existingItem.qty > 1) {
        return prevItems.map((i) =>
          i.name === item.name
            ? { ...i, qty: i.qty - 1, price: i.price / i.qty }
            : i
        );
      } else if (existingItem && existingItem.qty === 1) {
        return prevItems.filter((i) => i.name !== item.name);
      } else {
        return prevItems;
      }
    });
  };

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
            {/* <div className="w-full gap-3 flex  flex-wrap items-start ">
              {newOrder.map((items, i) => (
                <NewCartegoryCard
                  key={i}
                  icon={items.icon}
                  desc={items.desc}
                  name={items.name}
                  status={items.status}
                  onClick={() => handleItemClick(items)}
                />
              ))}
            </div> */}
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
                    decrememt={() => handleItemDecrement(items)}
                    increment={() => handleItemClick(items)}
                  />
                ))}
              </div>
            </div>
          </div>

          <OrderTicket selectedItems={selectedItems} />
        </div>
      </OrderLayout>
    </div>
  );
}

export default NewOrder;
type SelectedItem = {
  name: string; // This would be the item name
  qty: number; // Default to 1 on click
  price: number; // Add a placeholder or dynamic price if available
};
interface Item {
  icon: string;
  name: string;
  desc: string;
  status: boolean;
  qty: number;
  price: number;
}
const newOrder: Item[] = [
  {
    icon: chicken,
    desc: "20",
    name: "Chicken",
    status: false,
    qty: 1,
    price: 20,
  },
  { icon: burga, desc: "20", name: "burga", status: true, qty: 1, price: 15 },
  { icon: pizza, desc: "20", name: "pizza", status: true, qty: 1, price: 12 },
  { icon: pizza, desc: "20", name: "pizza", status: false, qty: 1, price: 12 },
  { icon: pizza, desc: "20", name: "pizza", status: false, qty: 1, price: 12 },
  { icon: pizza, desc: "20", name: "pizza", status: false, qty: 1, price: 12 },
  { icon: pizza, desc: "20", name: "pizza", status: false, qty: 1, price: 12 },
  { icon: pizza, desc: "20", name: "pizza", status: true, qty: 1, price: 12 },
  { icon: pizza, desc: "20", name: "pizza", status: false, qty: 1, price: 12 },
];
