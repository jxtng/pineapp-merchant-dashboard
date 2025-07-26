"use client";
import { useMemo, useState } from "react";
import { GridLinesChart } from "../charts/lines/lines";
import CustomPieChart from "../charts/pies/chart";
import { PrimaryInput } from "../inputs/input";
import Table from "../table/Table";
import { useGetAllReservations } from "@/hooks/dashboardQueries/reservationQueries";
import {
  calculateReservationStatusCounts,
  formatCurrency,
  formatReservationDate,
  formatReservationTime,
  aggregateReservationsByMonth,
} from "@/lib/reservationUtils";
import LegacySpinner from "../spinner";
import Empty from "../Empty";

export const ReservationReports = () => {
  const [searchInput, setSearchInput] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const { data, isLoading, isError } = useGetAllReservations(currentPage);

  // Calculate reservation status counts for pie chart
  const statusCounts = useMemo(() => {
    if (!data?.reservations) return undefined;
    return calculateReservationStatusCounts(data.reservations);
  }, [data?.reservations]);

  // Aggregate reservation data for chart
  const chartData = useMemo(() => {
    if (!data?.reservations) return undefined;
    return aggregateReservationsByMonth(data.reservations);
  }, [data?.reservations]);

  // Handle search input change
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchInput(e.target.value);
  };

  return (
    <div className="w-full">
      <div className="flex w-full flex-col justify-between gap-6 md:flex-row">
        <div className="flex h-[380px] flex-1 flex-col rounded-[10px] border border-primary bg-primary/4 p-7">
          <p className="text-lg leading-[25.6px] font-medium text-[#6E4C31] md:text-2xl">
            Total Reservation
          </p>
          <div className="-mt-10 -ml-5">
            {isLoading ? (
              <div className="flex h-[250px] items-center justify-center">
                <LegacySpinner />
              </div>
            ) : (
              <CustomPieChart statusCounts={statusCounts} />
            )}
          </div>{" "}
        </div>

        <div className="flex h-[380px] w-full flex-1 flex-col rounded-[10px] border border-primary bg-primary/4 p-4">
          <h3 className="mb-2 text-lg font-medium text-[#6E4C31]">
            Reservation Trends
          </h3>
          {isLoading ? (
            <div className="flex h-[300px] items-center justify-center">
              <LegacySpinner />
            </div>
          ) : (
            <GridLinesChart
              height={320}
              activeGraph="monthly"
              data={
                chartData || {
                  monthly: {
                    sales: Array(12).fill(0),
                    revenue: Array(12).fill(0),
                  },
                }
              }
            />
          )}
        </div>
      </div>
      <div className="mt-8 w-full">
        <PrimaryInput
          bg="bg-green-50/50 border-primary/26"
          name="search"
          type="search"
          placeholder="Search for reservation id, customer name, phone number or date"
          value={searchInput}
          onChange={handleSearchChange}
        />

        {isLoading ? (
          <div className="flex h-[200px] items-center justify-center">
            <LegacySpinner />
          </div>
        ) : (
          <ReportTable
            reservations={data?.reservations}
            isLoading={isLoading}
            isError={isError}
            searchQuery={searchInput}
          />
        )}
      </div>
    </div>
  );
};

const ReportTable = ({
  reservations,
  isLoading,
  isError,
  searchQuery,
}: {
  reservations?: any[];
  isLoading?: boolean;
  isError?: boolean;
  searchQuery?: string;
}) => {
  const handleRowSelect = (selectedRows: any[]) => {
    console.log("Selected rows:", selectedRows);
  };

  const filteredData = useMemo(() => {
    if (!reservations || !searchQuery) return reservations;

    return reservations.filter((reservation) => {
      const searchStr = searchQuery.toLowerCase();
      return (
        reservation._id?.toLowerCase().includes(searchStr) ||
        reservation.customer_details?.full_name
          ?.toLowerCase()
          .includes(searchStr) ||
        reservation.customer_details?.phone_number
          ?.toLowerCase()
          .includes(searchStr) ||
        reservation.status?.toLowerCase().includes(searchStr)
      );
    });
  }, [reservations, searchQuery]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-10">
        <LegacySpinner />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="py-10 text-center">
        <p className="text-red-500">
          Error loading reservation data. Please try again.
        </p>
      </div>
    );
  }
  if (!reservations || reservations.length === 0) {
    return (
      <Empty
        title="No reservations found"
        description="There are no reservations to display."
      />
    );
  }

  // Transform API data to match table format
  const tableData = filteredData?.map((reservation) => ({
    reservation__id: reservation._id?.slice(0, 8) || "-",
    customer_name: reservation.customer_details?.full_name || "-",
    phoneNumber: reservation.customer_details?.phone_number || "-",
    reservation_date: formatReservationDate(reservation.start_time),
    check_in: formatReservationTime(reservation.start_time),
    check_out: formatReservationTime(reservation.end_time),
    total: formatCurrency(reservation.total || 0),
    status: reservation.status || "pending",
  }));

  return (
    <div className="">
      <Table
        headerClasses={"bg-transparent border-none text-neutral-800"}
        columns={reservation_theader}
        data={tableData || []}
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
      <div className="border-r border-[#5E5E5E] pr-4 lg:pr-0">
        <p className="text-sm font-light text-primary">Reservation Id</p>
        <p className="text-base font-light">{row.reservation__id}</p>
      </div>
    ),
  },
  {
    Header: "",
    accessor: "",
    Cell: (row: any) => (
      <div className=" ">
        <p className="text-sm font-light text-primary">Customer Name</p>
        <p className="text-base font-light">{row.customer_name}</p>
      </div>
    ),
  },
  {
    Header: "",
    accessor: "",
    Cell: (row: any) => (
      <div className=" ">
        <p className="text-sm font-light text-primary">Phone Number</p>
        <p className="text-base font-light">{row.phoneNumber}</p>
      </div>
    ),
  },
  {
    Header: "",
    accessor: "",
    Cell: (row: any) => (
      <div className=" ">
        <p className="text-sm font-light text-primary">Reservation date</p>
        <p className="text-base font-light">{row.reservation_date}</p>
      </div>
    ),
  },
  {
    Header: "",
    accessor: "",
    Cell: (row: any) => (
      <div className=" ">
        <p className="text-sm font-light text-primary">Check In</p>
        <p className="text-base font-light">{row.check_in}</p>
      </div>
    ),
  },
  {
    Header: "",
    accessor: "",
    Cell: (row: any) => (
      <div className="border-r border-[#5E5E5E] pr-4 lg:pr-0">
        <p className="text-sm font-light text-primary">Check Out</p>
        <p className="text-base font-light">{row.check_out}</p>
      </div>
    ),
  },
  {
    Header: "",
    accessor: "",
    Cell: (row: any) => (
      <div className=" ">
        <p className="text-sm font-light text-primary">Total</p>
        <p className="text-base font-light">{row.total}</p>
      </div>
    ),
  },
];
