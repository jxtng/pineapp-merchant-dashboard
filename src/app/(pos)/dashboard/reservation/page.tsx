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
  }, [categories, activeView, merchantDetails?.data?.merchant?.work_period]);

  const handleEditReservable = (reservable: any) => {
    setSelectedReservable(reservable);
    setSideBarItems(
      reservable.type === "table" ? "Slot /Table /Space" : "Room Details"
    );
    setOpensideBar(true);
  };

  return (
    <div className="flex flex-col items-start">
      {/* Table | Room Reservation Tab */}
      <div className="w-full max-w-[90%] mx-auto flex sm:h-12 xxl:h-[4.4063rem] rounded-[0.7831rem] overflow-hidden">
        <button
          type="button"
          className={classNames(
            activeView === "table"
              ? "bg-primary text-white"
              : "bg-neutral-200 text-neutral-400",
            "flex-1 transition-colors duration-300 ease-linear max-sm:text-xs md:text-lg font-semibold max-sm:py-2"
          )}
          onClick={() => setActiveView("table")}
        >
          Table Reservation
        </button>
        <button
          type="button"
          className={classNames(
            activeView === "room"
              ? "bg-primary text-white"
              : "bg-neutral-200 text-neutral-400",
            "flex-1 transition-colors duration-300 ease-linear max-sm:text-xs md:text-lg font-semibold max-sm:py-2"
          )}
          onClick={() => setActiveView("room")}
        >
          Room Reservation
        </button>
      </div>

      {/* Category Selection and Search Bar */}
      <div className="flex mt-10 lg:mb-10 w-full flex-col  items-center gap-6 justify-between ">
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
                  className={`font-medium text-base capitalize px-5 py-2.5 transition-all duration-300 border-b-2 rounded-sm ${
                    filterOption?.name === category.name
                      ? "shadow-sm border-primary text-primary"
                      : "border-gray-50"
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
              className="rounded-full items-center block bg-primary w-[35.66px] h-[35.66px] justify-center font-[800] text-white"
            >
              +
            </button>
          </div>
          <div className="flex lg:flex-row flex-col md:my-4 w-full md:justify-end md:items-end gap-4">
            <div className="flex flex-row w-auto justify-end gap-3">
              <PrimaryDatePicker
                selected={date}
                setSelected={setDate}
                className="h-[52px] px-3 rounded-[10px] border-primary/[26%] border-[1px] bg-green-50/50"
              />
              <PrimaryButton
                variant="green"
                className="h-[52px] px-5 rounded-[10px]"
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
        <div className="w-full">
          <div className="flex w-full gap-2 lg:gap-4 relative">
            <input
              placeholder="Search a name or reservation..."
              type="search"
              disabled={categories?.length === 0}
              className="h-[52px] w-full px-3  rounded-[10px] border-primary/[26%] border-[1px] bg-green-50/50"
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

      {/* Reservation Calendar */}
      <div className="w-full max-lg:mt-10">
        {isLoadingCategories || isLoading ? (
          <Spinner />
        ) : !categories || categories?.length <= 0 ? (
          <Empty />
        ) : filterOption ? (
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
              description={
                !filterOption
                  ? "Please select a category"
                  : "You have no reservations for this date"
              }
            />
          </div>
        )}
      </div>

      {/* Sidebar for Adding New Reservation */}
      <SidebarOptions title={sideBarItems}>
        {sideBarItems === "New Reservation" && (
          <AddReservation
            type={activeView}
            filterOption={filterOption}
            workPeriod={merchantDetails?.data?.merchant?.work_period}
          />
        )}

        {/* Sidebar for Adding New Category */}
        {sideBarItems === "Add New Category" && (
          <ReservationCategoryCards
            type={activeView}
            handleClose={handleClose}
          />
        )}

        {/* Sidebar for Editing Table/Slot/Space Details */}
        {sideBarItems === "Slot /Table /Space" && (
          <EditTableDetails
            data={selectedReservable}
            handleClose={handleClose}
          />
        )}

        {/* Sidebar for Editing Room Details */}
        {sideBarItems === "Room Details" && (
          <EditRoomDetails
            data={selectedReservable}
            handleClose={handleClose}
          />
        )}
      </SidebarOptions>

      {/* Success Modal */}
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
