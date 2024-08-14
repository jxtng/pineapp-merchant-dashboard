"use client";

import { useState } from "react";
import NotificationLayout from "../layouts/notificationLayout";
import NotificationCard from "../statCards/notificationCard";

type Props = {};

function Notifications({}: Props) {
  const [filterOption, setFilterOption] = useState("all");
  const [searchKeyword, setSearchKeyword] = useState("");
  const filteredNotifications = notification.filter((list) => {
    const matchesStatus =
      filterOption === "all" ||
      filterOption === "" ||
      list.title === filterOption;

    const matchesSearch =
      list?.desc?.toLowerCase().includes(searchKeyword.toLowerCase()) ||
      list?.desc?.toLowerCase().includes(searchKeyword.toLowerCase());

    return matchesStatus && matchesSearch;
  });
  const notificationOption = ["all", "unread", "read"];
  return (
    <NotificationLayout
      headerLink={notificationOption}
      filterOption={filterOption}
      setFilterOption={setFilterOption}
      setSearchKeyword={setSearchKeyword}
    >
      <div>
        {filteredNotifications.map((list, i) => (
          <NotificationCard
            date={list.date}
            desc={list.desc}
            readStatus={list.readStatus}
            title={list.title}
            key={i}
          />
        ))}
      </div>
    </NotificationLayout>
  );
}

export default Notifications;

const notification = [
  {
    title: "Low Inventory Alert",
    desc: "This is to notify you that the following items are running low in stock:",
    date: "7/8/24",
    readStatus: true,
  },
  {
    title: "Low Inventory Alert",
    desc: "This is to notify you that the following items are running low in stock:",
    date: "7/8/24",
    readStatus: false,
  },
  {
    title: "Low Inventory Alert",
    desc: "This is to notify you that the following items are running low in stock:",
    date: "7/8/24",
    readStatus: true,
  },
  {
    title: "Low Inventory Alert",
    desc: "This is to notify you that the following items are running low in stock:",
    date: "7/8/24",
    readStatus: false,
  },
  {
    title: "Low Inventory Alert",
    desc: "This is to notify you that the following items are running low in stock:",
    date: "7/8/24",
    readStatus: false,
  },
  {
    title: "Low Inventory Alert",
    desc: "This is to notify you that the following items are running low in stock:",
    date: "7/8/24",
    readStatus: true,
  },
];
