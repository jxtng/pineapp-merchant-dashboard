import { ReactNode } from "react";
import { PrimaryButton } from "../button/button";
import { useRouter } from "next/navigation";
import { Pagination } from "@mui/material";

type HeaderProps = {
  setFilterOption: (option: string) => void;
  setSearchKeyword: (keyword: string) => void;
  setOpen?: () => void;
  children: ReactNode;
  filterOption: string;
  headerLink?: string[];
  newOrder?: boolean;
  orderCounts?: { [key: string]: number };
  totalOrders?: number;
  page?: number;
  setPage?: (page: number) => void;
  deliveryTypeFilter?: string;
  setDeliveryTypeFilter?: (type: string) => void;
};

export const OrderLayout: React.FC<HeaderProps> = ({
  setFilterOption,
  setSearchKeyword,
  children,
  filterOption,
  headerLink,
  newOrder,
  setOpen,
  orderCounts = {},
  totalOrders = 0,
  page = 1,
  setPage,
  deliveryTypeFilter = "ALL",
  setDeliveryTypeFilter = () => {},
}) => {
  const totalPages = Math.ceil(totalOrders / 10);
  const router = useRouter();

  const handleTakeNewOrder = () => {
    router.push(`/dashboard/order/new`);
  };
  return (
    <div className="w-full font-manrope">
      <div className="flex mb-[24px] w-full flex-col sm:flex-row items-start justify-between">
        <div className="flex w-full items-start justify-start flex-1">
          <div className="flex flex-wrap whitespace-nowrap mb-3 gap-4 items-start">
            {headerLink?.map((orders: string, index) => (
              <button
                type="button"
                className={`font-medium text-base capitalize px-5 py-2.5 transition-all duration-300 border-b-2 rounded-sm ${
                  filterOption === orders
                    ? "shadow-sm border-primary text-primary"
                    : "border-gray-50"
                }`}
                key={index}
                onClick={() => setFilterOption(orders)}
              >
                <span className="flex items-center gap-2">
                  {orders.toLowerCase()}
                  {orders === "PENDING" && orderCounts["PENDING"] > 0 && (
                    <span className="inline-flex items-center justify-center w-4 h-4 text-[0.65rem] font-semibold text-white bg-red-500 rounded-full">
                      {orderCounts["PENDING"]}
                    </span>
                  )}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="flex justify-end flex-col lg:flex-row gap-3">
          {newOrder && (
            <PrimaryButton
              size="sm"
              className="w-fit"
              onClick={handleTakeNewOrder}
            >
              Take New Order
            </PrimaryButton>
          )}
          {!newOrder && (
            <input
              placeholder="Search products..."
              type="search"
              className="w-full lg:w-[450px] p-3 rounded-[10px] border-primary/[26%] border-[1px] bg-green-50/50"
              onChange={(e) => setSearchKeyword(e.target.value)}
            />
          )}
        </div>
      </div>
      {/* Delivery Type Filter - Only show for newOrder */}
      {newOrder && (
        <div className="flex mb-6 w-full">
          <div className="flex flex-wrap whitespace-nowrap gap-4 items-start">
            {["ALL", "In-House Request", "3rd Party"].map((deliveryType) => (
              <button
                type="button"
                className={`font-medium text-base capitalize px-5 py-2.5 transition-all duration-300 border-b-2 rounded-sm ${
                  deliveryTypeFilter === deliveryType
                    ? "shadow-sm border-primary text-primary"
                    : "border-gray-50"
                }`}
                key={deliveryType}
                onClick={() => setDeliveryTypeFilter(deliveryType)}
              >
                {deliveryType}
              </button>
            ))}
          </div>
        </div>
      )}
      {newOrder && (
        <div className="mb-6">
          <h2 className="text-2xl font-semibold text-neutral-800 capitalize">
            {orderCounts[filterOption] || 0}{" "}
            {filterOption.toLowerCase() === "all"
              ? ""
              : filterOption.toLowerCase()}{" "}
            order
            {orderCounts[filterOption] !== 1 ? "s" : ""}
          </h2>
        </div>
      )}{" "}
      {newOrder && (
        <div className="flex flex-col lg:flex-row gap-4 items-start justify-between lg:items-center mb-8">
          <input
            placeholder="Search for an order by order ID or customer name..."
            type="search"
            className="w-full p-3 max-w-2xl rounded-[10px] border-primary/[26%] border-[1px] bg-green-50/50"
            onChange={(e) => setSearchKeyword(e.target.value)}
          />
        </div>
      )}
      {children}
      {totalPages > 1 && (
        <Pagination
          className="w-fit mx-auto mt-6"
          page={page}
          count={totalPages}
          onChange={(_, page) => setPage?.(page)}
        />
      )}
    </div>
  );
};
