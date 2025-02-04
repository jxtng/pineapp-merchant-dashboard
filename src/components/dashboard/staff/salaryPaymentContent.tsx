"use client";
import { addCommasToNumber, classNames } from "@/src/utils/function";
import { useState } from "react";
import { PrimaryButton } from "@/src/components/button/button";
import { useModal } from "@/src/components/modals/modal";
import { FaAngleDown } from "react-icons/fa6";
import PaySalaryTable from "@/src/components/dashboard/staff/paySalary";
import { useGetStaff } from "@/src/hooks/dashboardQueries/staffQueries";
import Spinner from "../../spinner";
import useDebounce from "@/src/hooks/useDebounce";
import Select from "../../select/select";
import useStaff from "@/src/hooks/dashboardQueries/staffQueries";

const SalaryPaymentContent = () => {
  const [page, setPage] = useState<number>(0);
  const [successText, setSuccessText] = useState("");
  const [inputValue, setInputValue] = useState("");
  const [filter, setFilter] = useState<string>("all");
  const debouncedInputValue = useDebounce(inputValue, 700);
  const { data, isLoading, isFetching } = useGetStaff(
    page + 1,
    debouncedInputValue
  );
  const { payStaff } = useStaff();

  const handleRowSelect = (selectedRows: any[]) => {
    console.log("Selected rows:", selectedRows);
  };
  const { openModal } = useModal();

  const handlePayAll = async () => {
    let amountPaid = 0;
    let count = 0;

    if (data && data.staffs) {
      for (const staff of data.staffs) {
        if (staff.payments === null) {
          count++;
          amountPaid += Number(staff.salary);
          await payStaff.mutateAsync({
            staffId: staff._id,
            salary: staff.salary,
          });
        }
      }

      if (count > 0) {
        setSuccessText(
          `Salary Payment Have been made to ${count} Staff, a total sum of #${addCommasToNumber(
            amountPaid
          )}`
        );
      } else {
        setSuccessText("All Staff have been paid");
      }
      openModal();
    }
  };

  const filteredData = data?.staffs.filter((staff: any) => {
    if (filter === "all") return true;
    if (filter === "paid") return staff.payments !== null;
    if (filter === "unpaid") return staff.payments === null;
  });

  const totalSalaryPayout = data?.staffs.reduce((acc: number, staff: any) => {
    if (staff.payments !== null) {
      return acc + staff.salary;
    }
    return acc;
  }, 0);

  return (
    <article>
      <section>
        <div className="flex justify-between items-center">
          <h2 className="text-[#333333] font-medium font-poppins text-[1.5625rem] leading-[2.3438rem]">
            Pay Salary
          </h2>
          {/* <div className="relative text-[0.8594rem] leading-[20.62px] w-max border border-[#008B4D] flex items-center h-[2.0625rem] px-[1.1894rem] text-[#008B4D] rounded-[0.4012rem] mt-4 font-medium font-poppins">
            <span className="pr-6">Month</span>
            <FaAngleDown className="absolute right-2 top-1/2 -translate-y-1/2" />
          </div> */}
        </div>

        <div className="flex max-md:flex-col md:items-center md:justify-between gap-8 mt-10">
          <div className="flex max-md:flex-col md:items-center">
            <div className="flex gap-4 lg:gap-8 max-w-[25.4375rem]">
              <span className="text-lg font-semibold min-w-[149px]">
                Total No <br /> of Staff:
                <span className="font-extrabold text-mid-green">
                  {data?.meta?.total} Staff
                </span>
              </span>

              <div className="w-px border-r border-black"></div>

              <span className="text-lg font-semibold mr-4">
                Total Salary Payout:
                <span className="font-extrabold text-mid-green">
                  ₦{addCommasToNumber(totalSalaryPayout)}
                </span>
              </span>
            </div>
          </div>

          <PrimaryButton
            className="h-12 whitespace-nowrap"
            width="max-w-[16.5625rem] w-full"
            onClick={handlePayAll}
          >
            Pay All
          </PrimaryButton>
        </div>

        <div className="flex gap-4 w-full items-center mt-8 flex-col sm:flex-row">
          <input
            placeholder="Search Staff"
            type="search"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            className="h-12 w-full px-3 rounded-[10px] border-[#008B4D]/[26%] border-[1px] bg-[#FFFFF0] flex-grow outline-none"
          />

          <div className="flex-shrink-0">
            <Select
              name="filter"
              placeholder="Filter By"
              variant="plain"
              options={[
                { label: "All", value: "all" },
                { label: "Paid", value: "paid" },
                { label: "Unpaid", value: "unpaid" },
              ]}
              onSelect={(option: { label: string; value: string }) =>
                setFilter(option.value)
              }
            />
          </div>

          {/* <button
            type="button"
            className="underline text-mid-green underline-offset-2 font-medium whitespace-nowrap"
          >
            View Staff Salary History
          </button> */}
        </div>

        {isLoading ? (
          <div className="pt-2">
            <Spinner />
          </div>
        ) : (
          <PaySalaryTable
            data={filteredData || []}
            successText={successText}
            setSuccessText={setSuccessText}
            page={page}
            setPage={setPage}
            totalPages={Math.ceil(data?.meta?.total / data?.meta?.limit) ?? 0}
          />
        )}
      </section>
    </article>
  );
};

export default SalaryPaymentContent;
