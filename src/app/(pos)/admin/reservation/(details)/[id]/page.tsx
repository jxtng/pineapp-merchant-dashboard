'use client';
import reserverImg from '@/src/assets/dashboardIcons/reserved.svg';
import AddReservation from '@/src/components/Reservation/addReservation';
import { PrimaryButton } from '@/src/components/button/button';
import SidebarOptions from '@/src/components/layouts/sidebarOptions';
import Modal from '@/src/components/modals/modal';
import Spinner from '@/src/components/spinner';
import ReservationCards from '@/src/components/statCards/reservationCards';
import {
  useReservationMutations,
  useSingleReservation,
} from '@/src/hooks/dashboardQueries/reservationQueries';
import { useMerchantProfile } from '@/src/hooks/dashboardQueries/useSettings';
import { sidebarOptionAtom } from '@/src/store/uiAtoms';
import dayjs from 'dayjs';
import { useSetAtom } from 'jotai';
import Image from 'next/image';
import { useParams } from 'next/navigation';
import { useState } from 'react';

function Booked() {
  const [isOpen, setIsopen] = useState(false);
  const [type, setType] = useState('');
  const { id } = useParams();
  const { data, isLoading } = useSingleReservation(id as string);
  const { merchantDetails } = useMerchantProfile();
  const reservation = data?.reservation;

  const { checkinCheckoutCancelReservation } = useReservationMutations();

  const setOpensideBar = useSetAtom(sidebarOptionAtom);
  const reservation_det = [
    {
      key: reservation?.reservable?.type === 'table' ? 'Table' : 'Room',
      value: reservation?.reservable?.name,
    },
    {
      key: 'Max number',
      value: reservation?.expected_number_of_guests,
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
      value: reservation?.status,
    },
    {
      key: 'Check In Date/Time',
      value: dayjs(reservation?.start_time).format('DD/MM/YYYY : hh:mm a'),
    },
    {
      key: 'Check Out Date/Time',
      value: dayjs(reservation?.end_time).format('DD/MM/YYYY : hh:mm a'),
    },
  ];
  const customer_details = [
    { key: 'title', value: reservation?.customer_details?.title },
    { key: 'Full name', value: reservation?.customer_details?.full_name },
    {
      key: 'Phone number',
      value: reservation?.customer_details?.phone_number,
    },
    {
      key: 'Email address',
      value: reservation?.customer_details?.email_address,
    },
    {
      key: 'Card ID',
      value: `${reservation?.customer_details?.id_type} ${reservation?.customer_details?.id_number}`,
    },
  ];
  const additional_info = [
    reservation?.third_party_contact?.name && {
      title: 'Third Party Booking for',
      text: `${reservation?.third_party_contact?.name} / ${reservation?.third_party_contact?.phone_number}`,
    },
    {
      title: 'Reservation Instruction',
      text: reservation?.other_details,
    },
  ];

  const handleClose = () => {
    setIsopen(false);
    setType('');
  };
  const handleUpdate = async (val: string) => {
    checkinCheckoutCancelReservation
      .mutateAsync({
        id: reservation._id,
        type: val,
      })
      .then(() => handleClose());
  };

  return (
    <div className="flex flex-col w-full items-start">
      <div className="w-full flex items-center justify-center">
        <Image src={reserverImg} alt={'reservation'} className="w-full" />
      </div>
      {isLoading ? (
        <Spinner />
      ) : (
        <>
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
          {reservation?.status !== 'cancelled' &&
            reservation?.status !== 'completed' && (
              <div className="flex items-end my-4  justify-end w-full">
                <div className="max-sm:flex-wrap-reverse  flex gap-3   items-end w-fit h-auto">
                  {reservation?.status !== 'checked-in' && (
                    <button
                      className="underline whitespace-nowrap"
                      onClick={() => {
                        setIsopen(true);
                        setType('cancel');
                      }}
                    >
                      Cancel Reservation
                    </button>
                  )}
                  <PrimaryButton
                    className="w-fit lg:h-[3.5rem] h-[3rem] "
                    width="fit"
                    variant="transparent"
                    onClick={() => setOpensideBar(true)}
                  >
                    Change{' '}
                    {reservation?.reservable?.type === 'table'
                      ? 'Table'
                      : 'Room'}
                  </PrimaryButton>
                  {reservation?.status === 'checked-in' ? (
                    <PrimaryButton
                      width="fit lg:h-[3.5rem] h-[3rem]"
                      onClick={() => {
                        setIsopen(true);
                        setType('check-out');
                      }}
                    >
                      Checkout
                    </PrimaryButton>
                  ) : (
                    <PrimaryButton
                      width="fit lg:h-[3.5rem] h-[3rem]"
                      onClick={() => {
                        setIsopen(true);
                        setType('check-in');
                      }}
                    >
                      Check in
                    </PrimaryButton>
                  )}
                </div>
              </div>
            )}
        </>
      )}

      <SidebarOptions title={'Edit Reservation'}>
        <AddReservation
          type={reservation?.reservable?.type}
          workPeriod={merchantDetails?.data?.merchant?.work_period}
          reservation={reservation}
        />
      </SidebarOptions>
      <Modal isOpen={isOpen} onClose={handleClose} className="max-w-lg">
        <div className="min-h-[20vh] grid place-items-center">
          <p>Are you sure you want to {type} this reservation?</p>
          <div className="flex gap-4 max-sm:flex-col max-sm:mt-5">
            <PrimaryButton onClick={handleClose} disabled={isLoading}>
              No, Cancel
            </PrimaryButton>
            <PrimaryButton
              onClick={() => handleUpdate(type)}
              variant="red"
              disabled={
                isLoading || checkinCheckoutCancelReservation?.isPending
              }
            >
              {isLoading || checkinCheckoutCancelReservation?.isPending ? (
                <Spinner />
              ) : (
                'Yes'
              )}
            </PrimaryButton>
          </div>
        </div>
      </Modal>
    </div>
  );
}

export default Booked;
