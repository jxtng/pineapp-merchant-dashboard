"use client";
import { OrderLayout } from "@/src/components/layouts/orderLatout";
import OrderCard from "@/src/components/statCards/orderCard";
import useOrderQueries from "@/src/hooks/dashboardQueries/orderQueries";
import { useState } from "react";

function Order() {
  const [filterOption, setFilterOption] = useState("All");
  const { allOrders } = useOrderQueries();
  const orders = allOrders?.data?.orders;
  console.log(orders);
  const [searchKeyword, setSearchKeyword] = useState("");
  const filteredOrderCards = orders?.filter((list: any) => {
    const matchesStatus =
      filterOption === "All" ||
      filterOption === "" ||
      list.status === filterOption;

    const matchesSearch =
      list?.name?.toLowerCase().includes(searchKeyword.toLowerCase()) ||
      list?.order?.some((item: any) =>
        item.item.toLowerCase().includes(searchKeyword.toLowerCase())
      );

    return matchesStatus && matchesSearch;
  });

  const orderChoices = ["All", "In Process", "Completed", "Cancelled"];
  return (
    <div className="flex flex-col items-start">
      <OrderLayout
        newOrder={true}
        headerLink={orderChoices}
        setFilterOption={setFilterOption}
        setSearchKeyword={setSearchKeyword}
        filterOption={filterOption}
      >
        <div className="grid md:grid-cols-2 xl:grid-cols-3 place-items-center w-full justify-center gap-3">
          {orders?.map((list: any, index: number) => (
            <OrderCard
              tax={list.tax}
              sub_total={list.sub_total}
              order_id={list._id}
              items={list.items}
              customer_name={list.customer_name}
              status={list.status}
              key={index}
              number={index}
            />
          ))}
        </div>
      </OrderLayout>
    </div>
  );
}

export default Order;
