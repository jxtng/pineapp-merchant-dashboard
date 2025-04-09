"use client";
import Empty from "@/src/components/Empty";
import SchedulerComponent from "@/src/components/Reservation/ReservationCalendar";
import AddReservation from "@/src/components/Reservation/addReservation";
import EditTableDetails from "@/src/components/Reservation/editTableDetails";
import EditRoomDetails from "@/src/components/Reservation/edithRoomDetails";
import { ReservationCategoryCards } from "@/src/components/Reservation/reservationCards";
import { PrimaryButton } from "@/src/components/button/button";
import SuccessBox from "@/src/components/dashboard/staff/SuccessBox";
import PrimaryDatePicker from "@/src/components/date-picker";
import SidebarOptions from "@/src/components/layouts/sidebarOptions";
import Modal from "@/src/components/modals/modal";
import Spinner from "@/src/components/spinner";
import {
  useGetReservationCategory,
  useGetReservations,
  useSearchReservations,
} from "@/src/hooks/dashboardQueries/reservationQueries";
import { useMerchantProfile } from "@/src/hooks/dashboardQueries/useSettings";
import { useOnClickOutside } from "@/src/hooks/useClickoutside";
import useDebounce from "@/src/hooks/useDebounce";
import { sidebarOptionAtom } from "@/src/store/uiAtoms";
import {
  classNames,
  generateTimeSlots,
  transformReservationToEvent,
} from "@/src/utils/function";
import dayjs from "dayjs";
import { useSetAtom } from "jotai";
import { useEffect, useRef, useState } from "react";

function Reservation() {
  const [open, setOpen] = useState<boolean>(false);
  const [showOptions, setShowOptions] = useState<boolean>(false);
  const [inputValue, setInputValue] = useState("");
  const [sideBarItems, setSideBarItems] = useState("");
  const [selectedReservable, setSelectedReservable] = useState(null);
  const [timeSlots, setTimeSlots] = useState<string[]>([]);
  const [date, setDate] = useState(new Date());
  const debouncedInputValue = useDebounce(inputValue, 700);
  const { merchantDetails } = useMerchantProfile();
  console.log("Work Period:", merchantDetails?.data?.merchant?.work_period);
  const [activeView, setActiveView] = useState<"table" | "room">("table");
  const [filterOption, setFilterOption] = useState<any | null>(null);
  const { data: categories, isLoading: isLoadingCategories } =
    useGetReservationCategory(activeView);
  const { data: reservations, isLoading } = useGetReservations(
    dayjs(date).format("YYYY-MM-DD"),
    filterOption?._id
  );
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  useOnClickOutside(dropdownRef, () => {
    setShowOptions(false);
  });
  const { data: results, isLoading: isLoadingSearch } =
    useSearchReservations(debouncedInputValue);
  const setOpensideBar = useSetAtom(sidebarOptionAtom);
  const handleClose = () => {
    setOpensideBar(false);
    setSideBarItems("");
  };
  useEffect(() => {
    if (categories?.length > 0) {
      setFilterOption(categories[0]);
      const workPeriod = merchantDetails?.data?.merchant?.work_period;
      const timeSlotsFromWorkPeriod = workPeriod
        ? generateTimeSlots(workPeriod?.open_time, workPeriod?.close_time)
        : [];
      setTimeSlots(timeSlotsFromWorkPeriod);
    }
  }, [categories, activeView]);
  const handleEditReservable = (reservable: any) => {
    setSelectedReservable(reservable);
    setSideBarItems(
      reservable.type === "table" ? "Slot /Table /Space" : "Room Details"
    );
    setOpensideBar(true);
  };
  console.log({ results });
  return (
    <div className="flex flex-col items-start">
      <div className="w-full max-w-[90%] mx-auto flex sm:h-12 xxl:h-[4.4063rem] rounded-[0.7831rem] overflow-hidden">
        <button
          className={classNames(
            activeView === "table"
              ? "bg-[#008B4D] text-white"
              : "bg-[#8585851C] text-[#ADAFB5]",
            "flex-1 transition-colors duration-300 ease-linear max-sm:text-xs md:text-lg font-semibold max-sm:py-2"
          )}
          onClick={() => setActiveView("table")}
        >
          Table Reservation
        </button>
        <button
          className={classNames(
            activeView === "room"
              ? "bg-[#008B4D] text-white"
              : "bg-[#8585851C] text-[#ADAFB5]",
            "flex-1 transition-colors duration-300 ease-linear max-sm:text-xs md:text-lg font-semibold max-sm:py-2"
          )}
          onClick={() => setActiveView("room")}
        >
          Room Reservation
        </button>
      </div>

      <div className="flex  lg:mb-[40px]  w-full flex-col  items-center gap-6 justify-between ">
        <div className="md:flex flex-row w-full  whitespace-nowrap items-center justify-between">
          <div className="flex flex-wrap w-full gap-3 items-center max-md:my-4">
            {isLoadingCategories ? (
              <Spinner />
            ) : categories?.length === 0 ? (
              <span className="text-gray-500">No categories yet</span>
            ) : (
              categories?.map((category: any) => (
                <button
                  type="button"
                  className={`font-[500] text-base capitalize ${
                    filterOption?.name === category.name
                      ? "border-b-[1px] px-4 pb-[4px] rounded-[10px]   shadow-sm border-[#008B4D] text-[#008B4D]"
                      : ""
                  }`}
                  key={category._id ?? category.name}
                  onClick={() => setFilterOption(category)}
                >
                  {category.name}
                </button>
              ))
            )}
            <button
              onClick={() => {
                setSideBarItems("Add New Category");
                setOpensideBar(true);
              }}
              title="Add new category"
              className="rounded-full items-center block bg-green w-[35.66px] h-[35.66px] justify-center font-[800] text-white"
            >
              +
            </button>
          </div>
          <div className="flex lg:flex-row flex-col md:my-8 w-full md:justify-end md:items-end whitespace-nowrap">
            <div className="flex flex-row w-auto justify-end gap-3">
              <div className="w-full lg:w-fit">
                <PrimaryDatePicker selected={date} setSelected={setDate} />
              </div>
              <div className="w-full lg:w-fit">
                <PrimaryButton
                  variant="green"
                  onClick={() => {
                    setSideBarItems("New Reservation");
                    setOpensideBar(true);
                  }}
                >
                  New Reservation
                </PrimaryButton>
              </div>
            </div>
          </div>
        </div>
        <div className="w-full">
          <div className="flex w-full gap-2 lg:gap-4 relative">
            <input
              placeholder="Search a name or Order"
              type="search"
              disabled={categories?.length === 0}
              className="h-[52px] w-full px-3  rounded-[10px] border-[#008B4D]/[26%] border-[1px] bg-[#FFFFF0]"
              onChange={(e) => {
                setInputValue(e.target.value);
              }}
              onClick={() => setShowOptions(true)}
            />
            {showOptions && (
              <div
                className="px-1 absolute top-full -bottom-6 left-0 w-full z-10"
                ref={dropdownRef}
              >
                <div className=" bg-white drop-shadow px-3 py-10 rounded-xl">
                  {isLoadingSearch ? <Spinner /> : <Empty />}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      <div className="w-full max-lg:mt-10">
        {isLoadingCategories || isLoading ? (
          <Spinner />
        ) : !categories || categories?.length <= 0 ? (
          <Empty />
        ) : filterOption && timeSlots?.length > 0 ? (
          <SchedulerComponent
            events={
              reservations?.reservations?.map(transformReservationToEvent) || []
            }
            locations={filterOption?.reservables}
            timeSlots={timeSlots}
            columnLength={timeSlots.length + 1}
            onClick={handleEditReservable}
          />
        ) : (
          <div className="flex flex-col items-center justify-center w-full h-[300px]">
            <Empty
              title="No Reservations"
              description="You have no reservations for this date"
            />
          </div>
        )}
      </div>

      <SidebarOptions title={sideBarItems}>
        {sideBarItems === "New Reservation" && (
          <AddReservation
            type={activeView}
            filterOption={filterOption}
            workPeriod={merchantDetails?.data?.merchant?.work_period}
          />
        )}
        {sideBarItems === "Add New Category" && (
          <ReservationCategoryCards
            type={activeView}
            handleClose={handleClose}
          />
        )}
        {sideBarItems === "Slot /Table /Space" && (
          <EditTableDetails
            data={selectedReservable}
            handleClose={handleClose}
          />
        )}
        {sideBarItems === "Room Details" && (
          <EditRoomDetails
            data={selectedReservable}
            handleClose={handleClose}
          />
        )}
      </SidebarOptions>
      <Modal isOpen={open} onClose={() => setOpen(false)}>
        <SuccessBox
          closeModal={() => {
            setOpen(false);
            setSideBarItems("Add New Category");
            setOpensideBar(true);
          }}
          goHome={false}
          buttonText="Make more Reservations"
        />
      </Modal>
    </div>
  );
}

export default Reservation;

const events = [
  {
    name: "Alex Ikwere",
    location: "ist floor 1",
    time: "10:00",
    duration: 1,
    people: 1,
    status: "booked",
  },
  {
    name: "Alex Ikwere",
    location: "ist floor 4",
    time: "01:00",
    duration: 2,
    people: 8,
    status: "booked",
  },
  {
    name: "Alex Ikwere",
    location: "2nd floor 2",
    time: "04:00",
    duration: 3,
    people: 8,
    status: "reserved",
  },
  {
    name: "Alex Ikwere",
    location: "2nd floor 3",
    time: "11:00",
    duration: 1,
    people: 8,
    status: "reserved",
  },
  {
    name: "Alex Ikwere",
    location: "ist floor 2",
    time: "08:00",
    duration: 1,
    people: 1,
    status: "reserved",
  },
];
