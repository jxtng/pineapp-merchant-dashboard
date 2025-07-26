"use client";

import { isEmpty } from "lodash";
import { useState, useEffect } from "react";
import Empty from "../Empty";
import NotificationLayout from "../layouts/notificationLayout";
import LegacySpinner from "../spinner";
import NotificationCard from "../statCards/notificationCard";
import { useAtom } from "jotai";
import { currentPageAtom } from "@/store/uiAtoms";
import {
  useGetAllNotification,
  useMarkAsRead,
} from "@/hooks/dashboardQueries/notificationQueries";

function Notifications() {
  const {
    data: notifications,
    error,
    isLoading: loading,
  } = useGetAllNotification();
  const { mutate: markAsRead } = useMarkAsRead();

  const [filterOption, setFilterOption] = useState("all");
  const [searchKeyword, setSearchKeyword] = useState("");
  const [, setCurrentPage] = useAtom(currentPageAtom);

  useEffect(() => {
    setCurrentPage("Notifications");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const filteredNotifications = Array.isArray(notifications)
    ? notifications.filter((list: any) => {
        const matchesStatus =
          filterOption === "all" ||
          filterOption === "" ||
          list.readStatus === filterOption;

        const matchesSearch =
          list?.desc?.toLowerCase().includes(searchKeyword.toLowerCase()) ||
          list?.title?.toLowerCase().includes(searchKeyword.toLowerCase());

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
          <div className="relative mx-auto mt-10 w-full">
            <LegacySpinner />
          </div>
        ) : isEmpty(filteredNotifications) ? (
          <div className="relative mx-auto mt-10 w-full">
            <Empty />
          </div>
        ) : (
          filteredNotifications?.map((list: any, i: number) => (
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
