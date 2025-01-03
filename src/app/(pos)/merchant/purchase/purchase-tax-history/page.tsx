"use client";
import Empty from "@/src/components/Empty";
import { PrimaryInput } from "@/src/components/inputs/input";
import Spinner from "@/src/components/spinner";
import PurchaseHistoryCard from "@/src/components/statCards/purchaseHistoryCard";
import { useListMerchantTaxes } from "@/src/hooks/dashboardQueries/useMerchantTax";
import useDebounce from "@/src/hooks/useDebounce";
import { currentPageAtom } from "@/src/store/uiAtoms";
import { addCommasToNumber } from "@/src/utils/function";
import dayjs from "dayjs";
import { useAtom } from "jotai";
import { isEmpty } from "lodash";
import { useEffect, useState } from "react";

function PurchaseHistory({ search = true }: { search: boolean }) {
  const [page, setPage] = useState(1);
  const [inputValue, setInputValue] = useState("");
  const debouncedInputValue = useDebounce(inputValue, 700);
  const { data, isLoading } = useListMerchantTaxes(
    "Purchase Tax",
    page,
    debouncedInputValue
  );
  const [, setCurrentPage] = useAtom(currentPageAtom);

  useEffect(() => {
    setCurrentPage("Purchase Tax History");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div>
      {search && (
        <PrimaryInput
          name="search"
          type="search"
          size="sm"
          placeholder="Search for tax"
          bg="bg-[#FFFFF0]"
          value={inputValue}
          onChange={(e: any) => setInputValue(e.target.value)}
        />
      )}

      <div className="py-5" />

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
            text2={`₦${addCommasToNumber(list.amount)}`}
            text={`${list.name} - ${dayjs(list.date).format(
              "MMMM DD, YYYY "
            )} Purchase Tax`}
            time={dayjs(list.date).format("hh:mm a")}
            key={list._id}
            status={list.status}
          />
        ))
      )}
    </div>
  );
}

export default function Page() {
  return <PurchaseHistory search={true} />;
}
