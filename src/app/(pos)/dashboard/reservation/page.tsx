"use client";
import Empty from "@/components/Empty";
import SchedulerComponent from "@/components/Reservation/ReservationCalendar";
import AddReservation from "@/components/Reservation/addReservation";
import EditTableDetails from "@/components/Reservation/editTableDetails";
import EditRoomDetails from "@/components/Reservation/edithRoomDetails";
import { ReservationCategoryCards } from "@/components/Reservation/reservationCards";
import { PrimaryButton } from "@/components/button/button";
import SuccessBox from "@/components/dashboard/staff/SuccessBox";
import SidebarOptions from "@/components/layouts/sidebarOptions";
import Modal from "@/components/modals/modal";
import LegacySpinner from "@/components/spinner";
import {
  useGetReservationCategory,
  useGetReservations,
  useSearchReservations,
} from "@/hooks/dashboardQueries/reservationQueries";
import { useMerchantProfile } from "@/hooks/dashboardQueries/useSettings";
import { useOnClickOutside } from "@/hooks/useClickoutside";
import useDebounce from "@/hooks/useDebounce";
import { sidebarOptionAtom } from "@/store/uiAtoms";
import {
  classNames,
  generateTimeSlots,
  transformReservationToEvent,
} from "@/lib/utils";
import dayjs from "dayjs";
import { useSetAtom } from "jotai";
import { useEffect, useRef, useState } from "react";
import { DatePicker } from "@/components/ui/input-datetime";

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
    filterOption?._id,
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
      reservable.type === "table" ? "Slot /Table /Space" : "Room Details",
    );
    setOpensideBar(true);
  };

  return (
    <div className="flex flex-col items-start">
      {/* Table | Room Reservation Tab */}
      <div className="mx-auto flex w-full max-w-[90%] overflow-hidden rounded-[0.7831rem] sm:h-12 xl:h-[4.4063rem]">
        <button
          type="button"
          className={classNames(
            activeView === "table"
              ? "bg-primary text-white"
              : "bg-neutral-200 text-neutral-400",
            "flex-1 font-semibold transition-colors duration-300 ease-linear max-sm:py-2 max-sm:text-xs md:text-lg",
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
            "flex-1 font-semibold transition-colors duration-300 ease-linear max-sm:py-2 max-sm:text-xs md:text-lg",
          )}
          onClick={() => setActiveView("room")}
        >
          Room Reservation
        </button>
      </div>

      {/* Category Selection and Search Bar */}
      <div className="mt-10 flex w-full flex-col items-center justify-between gap-6 lg:mb-10">
        <div className="w-full flex-row items-center justify-between whitespace-nowrap md:flex">
          <div className="flex w-full flex-wrap items-center gap-3 max-md:my-4">
            {isLoadingCategories ? (
              <LegacySpinner />
            ) : categories?.length === 0 ? (
              <span className="text-gray-500">No categories yet</span>
            ) : (
              categories?.map((category: any) => (
                <button
                  type="button"
                  className={`rounded-sm border-b-2 px-5 py-2.5 text-base font-medium capitalize transition-all duration-300 ${
                    filterOption?.name === category.name
                      ? "border-primary text-primary shadow-sm"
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
              className="block h-[35.66px] w-[35.66px] items-center justify-center rounded-full bg-primary font-extrabold text-white"
            >
              +
            </button>
          </div>
          <div className="flex w-full flex-col gap-4 md:my-4 md:items-end md:justify-end lg:flex-row">
            <div className="flex w-auto flex-row justify-end gap-3">
              <DatePicker
                selected={date}
                onSelect={(date) => {
                  if (date) setDate(date);
                }}
                className="h-[52px] rounded-[10px] border border-primary/26 bg-green-50/50 px-3"
              />
              <PrimaryButton
                variant="green"
                className="h-[52px] rounded-[10px] px-5"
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
          <div className="relative flex w-full gap-2 lg:gap-4">
            <input
              placeholder="Search a name or reservation..."
              type="search"
              disabled={categories?.length === 0}
              className="h-[52px] w-full rounded-[10px] border border-primary/26 bg-green-50/50 px-3"
              onChange={(e) => {
                setInputValue(e.target.value);
              }}
              onClick={() => setShowOptions(true)}
            />
            {showOptions && (
              <div
                className="absolute top-full -bottom-6 left-0 z-10 w-full px-1"
                ref={dropdownRef}
              >
                <div className="rounded-xl bg-white px-3 py-10 drop-shadow">
                  {isLoadingSearch ? <LegacySpinner /> : <Empty />}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Reservation Calendar */}
      <div className="w-full max-lg:mt-10">
        {isLoadingCategories || isLoading ? (
          <LegacySpinner />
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
          <div className="flex h-[300px] w-full flex-col items-center justify-center">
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
