import { ReactNode } from "react";
import { PrimaryButton } from "../button/button";

type Props = {
  setFilterOption: (option: string) => void;
  setSearchKeyword: (keyword: string) => void;
  children: ReactNode;
  filterOption: string;
  headerLink?: string[];
  newOrder?: boolean;
  notificationCount?: string | number;
};

function NotificationLayout({
  setFilterOption,
  setSearchKeyword,
  notificationCount,
  children,
  filterOption,
  headerLink,
}: Props) {
  return (
    <div>
      <div className="flex flex-col space-y-5 pb-10">
        <p className="text-[#008B4D] text-base">
          You have {Number(notificationCount)} notification
          {Number(notificationCount) === 1 ? "" : "s"}
        </p>

        {notificationCount && Number(notificationCount) > 0 ? (
          <>
            <div className="flex md:flex-row flex-col w-full items-center justify-center pb-5">
              <div className="flex flex-row w-full items-center">
                <div className="flex flex-wrap whitespace-nowrap gap-3 items-start">
                  {headerLink?.map((orders: string, index) => (
                    <button
                      type="button"
                      className={`font-medium capitalize text-base px-4 pb-1 rounded-[10px] border-b shadow-sm ${
                        filterOption === orders
                          ? "border-[#008B4D] text-[#008B4D]"
                          : "border-transparent"
                      }`}
                      key={index}
                      onClick={() => setFilterOption(orders)}
                    >
                      {orders}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-start justify-center w-fit md:justify-end gap-3 ">
                <PrimaryButton variant="light-green">
                  Mark All as Read
                </PrimaryButton>
                <PrimaryButton variant="fill-red">Delete All</PrimaryButton>
              </div>
            </div>
          </>
        ) : null}

        <input
          placeholder="Search Notification"
          type="search"
          className="h-12 w-full px-4 rounded-[10px] border-[#008B4D]/[26%] border bg-green-50/50 outline-none"
          onChange={(e) => setSearchKeyword(e.target.value)}
        />
      </div>
      {children}
    </div>
  );
}

export default NotificationLayout;
