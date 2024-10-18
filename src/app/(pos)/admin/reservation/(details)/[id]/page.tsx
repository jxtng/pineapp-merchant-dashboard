'use client';
import reserverImg from '@/src/assets/dashboardIcons/reserved.svg';
import { PrimaryButton } from '@/src/components/button/button';
import ReservationCards from '@/src/components/statCards/reservationCards';
import { useSingleReservation } from '@/src/hooks/dashboardQueries/reservationQueries';
import Image from 'next/image';
import { useParams } from 'next/navigation';

function Booked() {
  const { id } = useParams();
  const { data, isLoading } = useSingleReservation(id as string);
  console.log({ data, isLoading });
  const handleRowSelect = (selectedRows: any[]) => {
    // console.log('Selected rows:', selectedRows);
  };
  return (
    <div className="flex flex-col w-full items-start">
      <div className="w-full flex items-center justify-center">
        <Image src={reserverImg} alt={'reservation'} className="w-full" />
      </div>
      <div className="w-full my-3">
        <p className="text-[25px] font-[500] leading-[35.7px] text-[#333333] font-manrope ">
          Reservation Details
        </p>
        <ReservationCards
          className="grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-y-6"
          data={reservation_det}
        />
      </div>
      <div className="w-full my-3">
        <p className="text-[25px] font-[500] leading-[35.7px] text-[#333333] font-manrope ">
          Customer Details
        </p>

        <ReservationCards
          className="grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-y-6"
          data={customer_details}
        />
      </div>
      <div className="w-full mt-3  ">
        <p className="text-[25px] font-[500] leading-[35.7px] text-[#333333] font-manrope ">
          Additional Information
        </p>
        <div className="bg-[#008B4D]/[4%] py-4 px-3 overflow-auto no-scrollbar rounded-[10px] w-full h-auto border-[1px] border-[#008B4D]/[4%]">
          {additional_info?.map((info, i) => (
            <div className="w-full h-auto gap-3 my-3" key={i}>
              <p className="text-[14px] leading-[21px] font-[500] text-[#008B4D]">
                {info.title}
              </p>
              <p className="text-[#292C2D] text-[14px] leading-[21px] font-[300]">
                {info.text}
              </p>
            </div>
          ))}
        </div>
      </div>
      <div className="flex items-end my-4  justify-end w-full">
        <div className="max-sm:flex-wrap-reverse  flex gap-3   items-end w-fit h-auto">
          <button className="underline whitespace-nowrap">
            Cancel Reservation
          </button>
          <PrimaryButton
            className="w-fit lg:h-[3.5rem] h-[3rem] "
            width="fit"
            variant="transparent"
          >
            Change Table/Room
          </PrimaryButton>
          <PrimaryButton width="fit lg:h-[3.5rem] h-[3rem]">
            Checkout
          </PrimaryButton>
        </div>
      </div>
    </div>
  );
}

export default Booked;

const reservation_det = [
  {
    key: 'Table number',
    value: 1,
  },
  {
    key: 'Max number',
    value: 4,
  },
  {
    key: 'reservation date',
    value: '28. 03. 2024',
  },
  {
    key: 'reservation time',
    value: '03 : 18 PM',
  },
  {
    key: 'deposite fee',
    value: '#12,000',
  },
  {
    key: 'status',
    value: 'Confirmed',
  },
  {
    key: 'Check In Date/Time',
    value: '01/07/2024 : 03:20pm',
  },
  {
    key: 'Check Out Date/Time',
    value: '01/07/2024  : 03:20pm',
  },
];
const customer_details = [
  { key: 'title', value: 'Mr' },
  { key: 'Full name', value: 'Alex Ikwere' },
  { key: 'Phone number', value: '+1234567890' },
  { key: 'Email address', value: 'watsonjoyce112@gmail.com' },
  { key: 'Card ID', value: 'Voters Card (A43DE32 NIG)' },
];
const additional_info = [
  {
    title: 'Third Party Booking for',
    text: 'Mrs Starr ezedinobi',
  },
  {
    title: 'Reservation Instruction',
    text: 'I would want you to suprise her with Money Bouquet, also have the trumpet guy present to add melody to our wedding proposal reservation',
  },
];
