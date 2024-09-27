'use client';
import SchedulerComponent from '@/src/components/Reservation/ReservationCalendar';
import { PrimaryButton } from '@/src/components/button/button';
import { useGetStaff } from '@/src/hooks/dashboardQueries/staffQueries';
import useDebounce from '@/src/hooks/useDebounce';
import { sidebarOptionAtom } from '@/src/store/uiAtoms';
import { classNames } from '@/src/utils/function';
import { useSetAtom } from 'jotai';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

function Reservation() {
  const [page, setPage] = useState<number>(0);
  const [inputValue, setInputValue] = useState('');
  const debouncedInputValue = useDebounce(inputValue, 700);
  const [activeView, setActiveView] = useState('staffManagement');
  const setOpensideBar = useSetAtom(sidebarOptionAtom);
  const router = useRouter();
  const allStaff = useGetStaff(page + 1, debouncedInputValue);
  const filterOption = '1st floor';
  return (
    <div className="flex flex-col items-start">
      <div className="w-full max-w-[90%] mx-auto flex sm:h-12 xxl:h-[4.4063rem] rounded-[0.7831rem] overflow-hidden">
        <button
          className={classNames(
            activeView === 'staffManagement'
              ? 'bg-[#008B4D] text-white'
              : 'bg-[#8585851C] text-[#ADAFB5]',
            'flex-1 transition-colors duration-300 ease-linear max-sm:text-xs md:text-lg font-semibold max-sm:py-2'
          )}
          onClick={() => setActiveView('staffManagement')}
        >
          Table Reservation
        </button>
        <button
          className={classNames(
            activeView === 'staffAttendance'
              ? 'bg-[#008B4D] text-white'
              : 'bg-[#8585851C] text-[#ADAFB5]',
            'flex-1 transition-colors duration-300 ease-linear max-sm:text-xs md:text-lg font-semibold max-sm:py-2'
          )}
          onClick={() => setActiveView('staffAttendance')}
        >
          Room Reservation
        </button>
      </div>

      <div className="flex  lg:mb-[40px]  w-full flex-col  items-center gap-6 justify-between ">
        <div className="flex flex-row w-full  whitespace-nowrap items-center justify-between">
          <div className="flex flex-wrap w-full gap-3 items-center">
            {category.map((category: any) => (
              <button
                className={`font-[500] text-base capitalize ${
                  filterOption === category.name
                    ? 'border-b-[1px] px-4 pb-[4px] rounded-[10px]   shadow-sm border-[#008B4D] text-[#008B4D]'
                    : ''
                }`}
                key={category._id ?? category.name}
                // onClick={() => setFilterOption(category.name)}
              >
                {category.name}
              </button>
            ))}
            <button
              onClick={() => {
                // setSidebarChildren(<InventoryCategoryCards />);
                // setSidebarTitle("Add New Category");
                // setOpensideBar(true);
              }}
              className="rounded-full items-center block bg-green w-[35.66px] h-[35.66px] justify-center font-[800] text-white"
            >
              +
            </button>
          </div>
          <div className="flex lg:flex-row flex-col my-8 w-full justify-end items-end whitespace-nowrap">
            <div className="flex flex-row w-auto justify-end gap-3">
              <div className="w-full lg:w-fit">
                <PrimaryButton variant="transparent">Today</PrimaryButton>
              </div>
              <div className="w-full lg:w-fit">
                <PrimaryButton variant="green">New Reservation</PrimaryButton>
              </div>
            </div>
          </div>
        </div>
        <div className="flex max-md:items-center gap-2 justify-end w-full">
          <div className="flex w-full gap-2 lg:gap-4">
            <input
              placeholder="Search a name or Order"
              type="search"
              className="h-[52px] w-full px-3  rounded-[10px] border-[#008B4D]/[26%] border-[1px] bg-[#FFFFF0]"
              // onChange={(e) => setSearchKeyword(e.target.value)}
            />
          </div>
        </div>
      </div>
      <div className="w-full">
        <SchedulerComponent
          events={events}
          locations={locations}
          timeSlots={timeSlots}
        />
      </div>
    </div>
  );
}

export default Reservation;

const category = [
  { name: '1st Floor' },
  { name: '2nd Floor' },
  { name: '3rd Floor' },
];
const timeSlots = [
  '10:00',
  '11:00',
  '12:00',
  '13:00',
  '14:00',
  '15:00',
  '16:00',
  '17:00',
  '18:00',
  '19:00',
  '20:00',
];

const locations = ['Bar', 'A1', 'A2', 'B1', 'B2', 'B3', 'C1', 'C2'];

const events = [
  {
    name: 'Alex Ikwere',
    location: 'A1',
    time: '10:00',
    duration: 1,
    people: 1,
    status: 'booked',
  },
  {
    name: 'Alex Ikwere',
    location: 'B1',
    time: '13:00',
    duration: 2,
    people: 8,
    status: 'booked',
  },
  {
    name: 'Alex Ikwere',
    location: 'Bar',
    time: '14:00',
    duration: 3,
    people: 8,
    status: 'reserved',
  },
  {
    name: 'Alex Ikwere',
    location: 'C2',
    time: '16:00',
    duration: 1,
    people: 8,
    status: 'reserved',
  },
  {
    name: 'Alex Ikwere',
    location: 'B2',
    time: '19:00',
    duration: 1,
    people: 1,
    status: 'reserved',
  },
];
