"use client";
import Empty from "@/src/components/Empty";
import { PrimaryInput } from "@/src/components/inputs/input";
import Spinner from "@/src/components/spinner";
import PurchaseHistoryCard from "@/src/components/statCards/purchaseHistoryCard";
import { useGetMerchantTax } from "@/src/hooks/dashboardQueries/useMerchantTax";
import useDebounce from "@/src/hooks/useDebounce";
import { addCommasToNumber } from "@/src/utils/function";
import dayjs from "dayjs";
import { isEmpty } from "lodash";
import { useState } from "react";

function PurchaseHistory() {
  const [page, setPage] = useState(0);
  const [inputValue, setInputValue] = useState("");
  const debouncedInputValue = useDebounce(inputValue, 700);
  const { data, isLoading } = useGetMerchantTax(page, debouncedInputValue);
  return (
    <div>
      <PrimaryInput
        name="search"
        type="search"
        size="sm"
        placeholder="search"
        bg="bg-green-50/50"
        value={inputValue}
        onChange={(e: any) => setInputValue(e.target.value)}
      />
      {isLoading ? (
        <div className="py-6">
          <Spinner />
        </div>
      ) : isEmpty(data?.tax) ? (
        <div className="py-6">
          <Empty />
        </div>
      ) : (
        data?.tax?.map((list: any) => (
          <PurchaseHistoryCard
            date={list.date}
            text2={`#${addCommasToNumber(list.amount)}`}
            text={`${list.name} - ${dayjs(list.date).format(
              "MMMM DD, YYYY "
            )} Purchase Tax`}
            time={dayjs(list.date).format("hh:mm a")}
            key={list._id}
          />
        ))
      )}
    </div>
  );
}

export default PurchaseHistory;
