"use client";

import {
  useGetAllNotification,
  useMarkAsRead,
} from "@/src/hooks/dashboardQueries/notificationQueries";
import { isEmpty } from "lodash";
import { useState } from "react";
import Empty from "../Empty";
import NotificationLayout from "../layouts/notificationLayout";
import Spinner from "../spinner";
import NotificationCard from "../statCards/notificationCard";
type Props = {};

function Notifications({}: Props) {
  const {
    data: notifications,
    error,
    isLoading: loading,
  } = useGetAllNotification();
  const { mutate: markAsRead } = useMarkAsRead();
  const [filterOption, setFilterOption] = useState("all");
  const [searchKeyword, setSearchKeyword] = useState("");
  console.log(notifications);
  const filteredNotifications = Array.isArray(notifications)
    ? notifications.filter((list: any) => {
        const matchesStatus =
          filterOption === "all" ||
          filterOption === "" ||
          list.title === filterOption;

        const matchesSearch =
          list?.desc?.toLowerCase().includes(searchKeyword.toLowerCase()) ||
          list?.desc?.toLowerCase().includes(searchKeyword.toLowerCase());

        return matchesStatus && matchesSearch;
      })
    : [];

  const notificationOption = ["all", "unread", "read"];

  return (
    <NotificationLayout
      headerLink={notificationOption}
      notificationCount={filteredNotifications.length}
      filterOption={filterOption}
      setFilterOption={setFilterOption}
      setSearchKeyword={setSearchKeyword}
    >
      <div>
        {loading ? (
          <div className="w-full relative mx-auto mt-10">
            <Spinner />
          </div>
        ) : isEmpty(filteredNotifications) ? (
          <div className="w-full relative mx-auto mt-10">
            <Empty />
          </div>
        ) : (
          filteredNotifications?.map(({ list, i }: any) => (
            <NotificationCard
              date={list.date}
              desc={list.desc}
              readStatus={list.readStatus}
              title={list.title}
              key={i}
            />
          ))
        )}
      </div>
    </NotificationLayout>
  );
}

export default Notifications;
