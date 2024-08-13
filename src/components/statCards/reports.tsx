"use client";

import { useState } from "react";
import { GridLinesChart } from "../charts/lines/lines";
import CustomPieChart from "../charts/pies/chart";
import { PrimaryInput } from "../inputs/input";
import Table from "../table/Table";

type Props = {};

export const ReservationReports = (props: Props) => {
  const [linkName, setLinkName] = useState("Confirmed");
  const chartType = ["Confirmed", "Awaited", "Cancelled", "Failed"];
  return (
    <div className="w-full">
      <div className="w-full flex flex-col lg:flex-row justify-between gap-6">
        <div className="flex flex-col p-4  flex-1 h-[381px] rounded-[10px] border-[1px] border-[#008B4D] bg-[#008B4D]/[4%]">
          <p className="text-[18px] lg:text-[25px] font-[500] leading-[25.6px] whitespace-nowrap text-[#6E4C31] font-manrope">
            Total Reservation
          </p>
          <CustomPieChart />
        </div>
        <div className="flex flex-col p-4 w-full h-[381px]  flex-1 rounded-[10px] border-[1px] border-[#008B4D] bg-[#008B4D]/[4%]">
          <div className="flex flex-wrap gap-3  w-auto whitespace-nowrap">
            {chartType?.map((chart: string, index) => (
              <button
                className={`font-[500]  text-[16px] leading-[24px] ${
                  linkName === chart
                    ? "border-b-[1px] px-4 pb-[4px]  rounded-[10px]  shadow-sm border-[#008B4D] text-[#008B4D]"
                    : ""
                }`}
                key={index}
                onClick={() => setLinkName(chart)}
              >
                {chart}
              </button>
            ))}
          </div>

          <GridLinesChart height={320} />
        </div>
      </div>
      <div className="mt-8 w-full">
        <PrimaryInput
          bg="bg-[#FFFFF0] border-[#008B4D]/[26%]"
          name="search"
          type="search"
          placeholder="Search"
        />

        <ReportTable />
      </div>
    </div>
  );
};

export const RevenueReports = (props: Props) => {
  const [linkName, setLinkName] = useState("Confirmed");
  const chartType = ["Confirmed", "Awaited", "Cancelled", "Failed"];
  return (
    <div>
      <div className="w-full flex justify-between gap-6">
        <div className="flex flex-col p-4  flex-1 h-[381px] rounded-[10px] border-[1px] border-[#008B4D] bg-[#008B4D]/[4%]">
          <p className="text-[25px] font-[500] leading-[25.6px] whitespace-nowrap text-[#6E4C31] font-manrope">
            Total Reservation
          </p>
          <CustomPieChart />
        </div>
        <div className="flex flex-col p-4 w-full h-[381px]  flex-1 rounded-[10px] border-[1px] border-[#008B4D] bg-[#008B4D]/[4%]">
          <div className="flex flex-wrap gap-3  w-auto whitespace-nowrap">
            {chartType?.map((chart: string, index) => (
              <button
                className={`font-[500]  text-[16px] leading-[24px] ${
                  linkName === chart
                    ? "border-b-[1px] px-4 pb-[4px]  rounded-[10px]  shadow-sm border-[#008B4D] text-[#008B4D]"
                    : ""
                }`}
                key={index}
                onClick={() => setLinkName(chart)}
              >
                {chart}
              </button>
            ))}
          </div>

          <GridLinesChart height={320} />
        </div>
      </div>
      <div className="mt-8 w-full">
        <PrimaryInput
          bg="bg-[#FFFFF0] border-[#008B4D]/[26%]"
          name="search"
          type="search"
          placeholder="Search"
        />
        {/* {reservation_.map((items, i) => ( */}
        <ReportTable
        // borderColor={
        //   i % 2 === 0
        //     ? " border-b-[1px] border-[#F99C32]/[40%] bg-[#F99C32]/[4%]"
        //     : "border-b-[1px] bg-[#008B4D]/[4%] border-[#008B4D]/[40%]  "
        //  }
        // {...items}
        // key={i}
        />
        {/*  ))} */}
      </div>
    </div>
  );
};

export const StaffReports = (props: Props) => {
  const [linkName, setLinkName] = useState("Prsenr");
  const chartType = ["Prsenr", "Absent", "Half Time", "On Leave"];
  return (
    <div>
      <div className="w-full flex justify-between gap-6">
        <div className="flex flex-col p-4  flex-1 h-[381px] rounded-[10px] border-[1px] border-[#008B4D] bg-[#008B4D]/[4%]">
          <p className="text-[25px] font-[500] leading-[25.6px] whitespace-nowrap text-[#6E4C31] font-manrope">
            Total Reservation
          </p>
          <CustomPieChart />
        </div>
        <div className="flex flex-col p-4 w-full h-[381px]  flex-1 rounded-[10px] border-[1px] border-[#008B4D] bg-[#008B4D]/[4%]">
          <div className="flex flex-wrap gap-3  w-auto whitespace-nowrap">
            {chartType?.map((chart: string, index) => (
              <button
                className={`font-[500]  text-[16px] leading-[24px] ${
                  linkName === chart
                    ? "border-b-[1px] px-4 pb-[4px]  rounded-[10px]  shadow-sm border-[#008B4D] text-[#008B4D]"
                    : ""
                }`}
                key={index}
                onClick={() => setLinkName(chart)}
              >
                {chart}
              </button>
            ))}
          </div>

          <GridLinesChart height={320} />
        </div>
      </div>
      <div className="mt-8 w-full">
        <PrimaryInput
          bg="bg-[#FFFFF0] border-[#008B4D]/[26%]"
          name="search"
          type="search"
          placeholder="Search"
        />
        {/* {reservation_.map((items, i) => ( */}
        <ReportTable
        // borderColor={
        //   i % 2 === 0
        //     ? " border-b-[1px] border-[#F99C32]/[40%] bg-[#F99C32]/[4%]"
        //     : "border-b-[1px] bg-[#008B4D]/[4%] border-[#008B4D]/[40%]  "
        // }
        // {...items}
        // key={i}
        />
        {/* ))} */}
      </div>
    </div>
  );
};

const ReportTable = ({

}: {

}) => {
  const handleRowSelect = (selectedRows: any[]) => {
    console.log("Selected rows:", selectedRows);
  };
  return (
    <div className="">
      {/* <Table
        table_topMargin={`mt-0 ${borderColor}`}
        tbodyClasses="divide-none"
        tableClasses="divide-none bg-[#008B4D]/[4%] p-2 overflow-auto no-scrollbar rounded-[10px]"
        headerClasses={"bg-transparent  text-green"}
        headColumns={reservation_theader?.map((item) => (
          <Thead
            className="text-[14px] leading-[21px] font-[500] text-[#008B4D]"
            key={item}
            text={item}
          />
        ))}
        rows={
          <tr>
            <TCell>
              <p className="text-[14px] font-[700] leading-[24px]">
                {reservation__id}
              </p>
            </TCell>
            <TCell>
              <p className="text-[14px] font-[400] leading-[24px]">
                {customer_name}
              </p>
            </TCell>

            <TCell>
              <p className="text-[14px] font-[400] leading-[24px]">
                {phoneNumber}
              </p>
            </TCell>
            <TCell>
              <p className="text-[14px] font-[400] leading-[24px]">
                {reservation_date}
              </p>
            </TCell>
            <TCell>
              <p className="text-[14px] font-[400] leading-[24px]">
                {check_in}
              </p>
            </TCell>
            <TCell>
              <p className="text-[14px] font-[400] leading-[24px]">
                {check_out}
              </p>
            </TCell>
            <TCell>
              <p className="text-[14px] font-[400] leading-[24px]">{total}</p>
            </TCell>
          </tr>
        }
      /> */}

      <Table
        headerClasses={"bg-transparent border-none text-black"}
        columns={reservation_theader}
        data={reservation_}
        handleRowSelect={handleRowSelect}
      />
    </div>
  );
};

const reservation_theader = [
  {
    Header: "",
    accessor: "",
    Cell: (row: any) => (
      <div className=" border-r-[1px] border-[#333]">
        <p className="text-[14px] leading-[21px] font-[500] text-[#008B4D]">
          Reservation Id
        </p>
        <p className="text-[16px] font-[300] leading-[24px]">
          {row.reservation__id}
        </p>
      </div>
    ),
  },
  {
    Header: "",
    accessor: "",
    Cell: (row: any) => (
      <div className=" ">
        <p className="text-[14px] leading-[21px] font-[500] text-[#008B4D]">
          Customer Name
        </p>
        <p className="text-[16px] font-[300] leading-[24px]">
          {row.phoneNumber}
        </p>
      </div>
    ),
  },
  {
    Header: "",
    accessor: "",
    Cell: (row: any) => (
      <div className=" ">
        <p className="text-[14px] leading-[21px] font-[500] text-[#008B4D]">
          Phone Number
        </p>
        <p className="text-[16px] font-[300] leading-[24px]">
          {row.customer_name}
        </p>
      </div>
    ),
  },
  {
    Header: "",
    accessor: "",
    Cell: (row: any) => (
      <div className=" ">
        <p className="text-[14px] leading-[21px] font-[500] text-[#008B4D]">
          Reservation date
        </p>
        <p className="text-[16px] font-[300] leading-[24px]">
          {row.reservation_date}
        </p>
      </div>
    ),
  },
  {
    Header: "",
    accessor: "",
    Cell: (row: any) => (
      <div className=" ">
        <p className="text-[14px] leading-[21px] font-[500] text-[#008B4D]">
          Check In
        </p>
        <p className="text-[16px] font-[300] leading-[24px]">{row.check_in}</p>
      </div>
    ),
  },
  {
    Header: "",
    accessor: "",
    Cell: (row: any) => (
      <div className=" border-r-[1px] border-[#333]">
        <p className="text-[14px] leading-[21px] font-[500] text-[#008B4D]">
          Check Out
        </p>
        <p className="text-[16px] font-[300] leading-[24px]">{row.check_out}</p>
      </div>
    ),
  },
  {
    Header: "",
    accessor: "",
    Cell: (row: any) => (
      <div className=" ">
        <p className="text-[14px] leading-[21px] font-[500] text-[#008B4D]">
          Total
        </p>
        <p className="text-[16px] font-[300] leading-[24px]">{row.total}</p>
      </div>
    ),
  },
];
const reservation_ = [
  {
    reservation__id: "#123456",
    customer_name: "Watson Grace",
    phoneNumber: 2345647890,
    reservation_date: "12.13.2024",
    check_in: "03:00 pm",
    check_out: "05:24 am",
    total: "#250.00",
  },
  {
    reservation__id: "#123456",
    customer_name: "Watson Grace",
    phoneNumber: 2345647890,
    reservation_date: "12.13.2024",
    check_in: "03:00 pm",
    check_out: "05:24 am",
    total: "#250.00",
  },
  {
    reservation__id: "#123456",
    customer_name: "Watson Grace",
    phoneNumber: 2345647890,
    reservation_date: "12.13.2024",
    check_in: "03:00 pm",
    check_out: "05:24 am",
    total: "#250.00",
  },
  {
    reservation__id: "#123456",
    customer_name: "Watson Grace",
    phoneNumber: 2345647890,
    reservation_date: "12.13.2024",
    check_in: "03:00 pm",
    check_out: "05:24 am",
    total: "#250.00",
  },
];
