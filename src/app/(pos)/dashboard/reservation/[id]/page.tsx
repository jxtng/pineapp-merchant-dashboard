"use client";
import reserverImg from "@/assets/dashboardIcons/reserved.jpg";
import AddReservation from "@/components/Reservation/addReservation";
import { PrimaryButton } from "@/components/button/button";
import SidebarOptions from "@/components/layouts/sidebarOptions";
import Modal from "@/components/modals/modal";
import { PaymentConfirmationModal } from "@/components/modals/PaymentConfirmationModal";
import LegacySpinner from "@/components/spinner";
import ReservationCards from "@/components/statCards/reservationCards";
import {
  useReservationMutations,
  useSingleReservation,
} from "@/hooks/dashboardQueries/reservationQueries";
import { useMerchantProfile } from "@/hooks/dashboardQueries/useSettings";
import { usePayment } from "@/hooks/usePayment";
import { sidebarOptionAtom } from "@/store/uiAtoms";
import { RESERVATION_STATUS } from "@/lib/constants";
import dayjs from "dayjs";
import { useSetAtom } from "jotai";
import Image from "next/image";
import { useParams } from "next/navigation";
import { useState } from "react";
import { toast } from "react-hot-toast";
import { FaCircleQuestion } from "react-icons/fa6";

function Booked() {
  const [isOpen, setIsopen] = useState(false);
  const [type, setType] = useState("");
  const { id } = useParams();
  const { data, isLoading } = useSingleReservation(id as string);
  const { merchantDetails } = useMerchantProfile();
  const reservation = data?.reservation;

  // Calculate payment values
  const subTotal = reservation?.subtotal || 0;
  const tax = reservation?.vat || 0;
  const total = subTotal + tax;

  // Payment related states
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const payment = usePayment();
  const { updateReservationMutation, checkinCheckoutCancelReservation } =
    useReservationMutations();

  const setOpensideBar = useSetAtom(sidebarOptionAtom);

  const reservation_det = [
    {
      key: reservation?.reservable?.type === "table" ? "Table" : "Room",
      value:
        reservation?.reservable?.name?.charAt(0).toUpperCase() +
        reservation?.reservable?.name?.slice(1),
    },
    {
      key: "Expected Guests",
      value: reservation?.expected_number_of_guests || "Not Specified",
    },
    {
      key: "Price",
      value:
        reservation?.reservable?.price === 0
          ? "Free"
          : `₦${reservation?.reservable?.price?.toLocaleString()}`,
    },
    {
      key: "Duration",
      value:
        reservation?.start_time && reservation?.end_time
          ? `${dayjs(reservation.end_time).diff(
              dayjs(reservation.start_time),
              "hour",
            )} hours`
          : "Not specified",
    },
    {
      key: "Status",
      value:
        reservation?.status?.charAt(0).toUpperCase() +
        reservation?.status?.slice(1).toLowerCase(),
    },
    {
      key: "Payment Status",
      value:
        reservation?.total === 0
          ? "Free"
          : reservation?.payment_status.charAt(0).toUpperCase() +
            reservation?.payment_status.slice(1),
    },
    {
      key: "Check In",
      value: dayjs(reservation?.start_time).format("DD MMMM, YYYY h:mm A"),
    },
    {
      key: "Check Out",
      value: dayjs(reservation?.end_time).format("DD MMMM, YYYY h:mm A"),
    },
    {
      key: "Subtotal",
      value:
        reservation?.subtotal === 0
          ? "Free"
          : `₦${reservation?.subtotal?.toLocaleString() || "0"}`,
    },
    {
      key: "VAT",
      value:
        reservation?.vat === 0
          ? "Free"
          : `₦${reservation?.vat?.toLocaleString() || "0"}`,
    },
    {
      key: "Service Fee",
      value:
        reservation?.service_fee === 0
          ? "Free"
          : `₦${reservation?.service_fee?.toLocaleString() || "0"}`,
    },
    {
      key: "Purchase Tax",
      value:
        reservation?.purchase_tax === 0
          ? "Free"
          : `₦${reservation?.purchase_tax?.toLocaleString() || "0"}`,
    },
    {
      key: "Total Amount",
      value:
        reservation?.total === 0
          ? "Free"
          : `₦${reservation?.total?.toLocaleString() || "0"}`,
    },
  ];

  const customer_details = [
    {
      key: "Title",
      value: reservation?.customer_details?.title || "Not Specified",
    },
    {
      key: "Full Name",
      value: reservation?.customer_details?.full_name || "Not Specified",
    },
    {
      key: "Phone Number",
      value: reservation?.customer_details?.phone_number || "Not Specified",
    },
    {
      key: "Email Address",
      value: reservation?.customer_details?.email_address || "Not Provided",
    },
    {
      key: "ID Type",
      value:
        reservation?.customer_details?.id_type?.replace(/_/g, " ") ||
        "Not Specified",
    },
    {
      key: "ID Number",
      value: reservation?.customer_details?.id_number || "Not Specified",
    },
  ];

  const additional_info = [
    // Only include third party info if it exists
    reservation?.third_party_contact?.name && {
      title: "Third Party Booking For",
      text: `${reservation?.third_party_contact?.name} (${
        reservation?.third_party_contact?.phone_number || "No phone provided"
      })`,
    },
    // Include created and updated timestamps
    {
      title: "Created",
      text: dayjs(reservation?.createdAt).format("DD MMMM, YYYY h:mm A"),
    },
    {
      title: "Last Updated",
      text: dayjs(reservation?.updatedAt).format("DD MMMM, YYYY h:mm A"),
    },
    // Only include other details if they exist and aren't "None"
    reservation?.other_details &&
      reservation.other_details.toLowerCase() !== "none" && {
        title: "Special Instructions",
        text: reservation.other_details,
      },
  ].filter(Boolean); // Remove any falsy values

  const handleClose = () => {
    setIsopen(false);
    setType("");
  };

  const handleUpdate = async (val: string) => {
    if (val === "payment") {
      // Handle payment flow
      setIsopen(false);
      initiatePayment();
    } else {
      // Handle other actions (check-in, check-out, cancel)
      checkinCheckoutCancelReservation
        .mutateAsync({
          id: reservation._id,
          type: val,
        })
        .then(() => handleClose());
    }
  };

  // Function to initiate payment process
  const initiatePayment = () => {
    console.log("Initiating payment for reservation:", reservation);
    if (!reservation) {
      toast.error("Cannot process payment. Invalid reservation data.");
      return;
    }

    setShowConfirmModal(true);
  };

  // Function to confirm and process payment
  const confirmPayment = () => {
    if (!reservation) return;

    payment.mutate(
      {
        amount: total,
        type: "RESERVATION",
        reservation_id: reservation._id,
      },
      {
        onSuccess: (response) => {
          setShowConfirmModal(false);
          // const accessCode = response?.paymentInfo?.data?.access_code;
          // if (accessCode) {
          //   paystackPopup(accessCode, {
          //     onSuccess: () => {
          //       updateReservationMutation.mutateAsync({
          //         id: reservation._id,
          //         status: RESERVATION_STATUS.CONFIRMED,
          //       });
          //     },
          //     onCancel: () => {
          //       toast.error("Payment cancelled");
          //     },
          //   });
          // } else {
          //   toast.success("Payment initiated successfully");
          //   updateReservationMutation.mutateAsync({
          //     id: reservation._id,
          //     status: RESERVATION_STATUS.CONFIRMED,
          //   });
          // }
        },
      },
    );
  };

  return (
    <div className="flex w-full flex-col items-start">
      <div className="relative mb-10 flex h-[20vh] w-full items-center justify-center overflow-hidden rounded-xl xl:h-[30vh]">
        <Image src={reserverImg} alt={"reservation"} className="w-full" />

        <div className="absolute bottom-4 left-4 rounded-lg bg-white px-4 py-2 shadow-sm">
          <p className="text-lg font-semibold text-primary capitalize">
            {reservation?.reservable?.name || "Loading..."}
          </p>
        </div>
      </div>
      {isLoading ? (
        <LegacySpinner />
      ) : (
        <>
          <div className="mb-8 w-full">
            <p className="mb-4 text-[25px] leading-[35.7px] font-medium text-neutral-800">
              Reservation Details
            </p>
            <ReservationCards
              className="grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4"
              data={reservation_det}
            />
          </div>
          <div className="mb-8 w-full">
            <p className="mb-4 text-[25px] leading-[35.7px] font-medium text-neutral-800">
              Customer Details
            </p>
            <ReservationCards
              className="grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3"
              data={customer_details}
            />
          </div>
          <div className="mb-8 w-full">
            <p className="mb-4 text-[25px] leading-[35.7px] font-medium text-neutral-800">
              Additional Information
            </p>
            <div className="no-scrollbar h-auto w-full overflow-auto rounded-[10px] border border-primary/4 bg-primary/4 px-4 py-6">
              {additional_info?.length > 0 ? (
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  {additional_info.map((info, i) => (
                    <div className="w-full" key={i}>
                      <p className="mb-2 text-[14px] leading-[21px] font-medium text-primary">
                        {info.title}
                      </p>
                      <p className="text-[14px] leading-[21px] font-light text-neutral-800">
                        {info.text}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-[14px] leading-[21px] font-light text-neutral-800">
                  No additional information available
                </p>
              )}
            </div>
          </div>

          {reservation?.status !== "cancelled" &&
            reservation?.status !== "completed" && (
              <div className="mt-8 flex w-full flex-wrap items-center justify-end gap-4 *:w-fit">
                {reservation?.status !== "checked-in" && (
                  <PrimaryButton
                    variant="red"
                    onClick={() => {
                      setIsopen(true);
                      setType("cancel");
                    }}
                  >
                    Cancel Reservation
                  </PrimaryButton>
                )}

                <PrimaryButton
                  variant="transparent"
                  onClick={() => setOpensideBar(true)}
                >
                  Change{" "}
                  {reservation?.reservable?.type === "table" ? "Table" : "Room"}
                </PrimaryButton>

                {/* Show payment button if payment is pending */}
                {reservation?.payment_status?.toLowerCase() === "pending" &&
                  (reservation?.reservable?.price > 0 ? (
                    <PrimaryButton
                      onClick={() => {
                        setIsopen(true);
                        setType("payment");
                      }}
                    >
                      Make Payment
                    </PrimaryButton>
                  ) : (
                    <div className="inline-block rounded-md border border-primary/50 bg-green-100 px-4 py-3 font-medium text-primary">
                      Free Reservation
                    </div>
                  ))}

                {/* Show check-in/check-out based on status, but only if payment is not pending or if it's free */}
                {reservation?.status === "checked-in" ? (
                  <PrimaryButton
                    onClick={() => {
                      setIsopen(true);
                      setType("check-out");
                    }}
                  >
                    Check Out
                  </PrimaryButton>
                ) : (
                  (reservation?.payment_status?.toLowerCase() !== "pending" ||
                    reservation?.reservable?.price === 0) && (
                    <PrimaryButton
                      onClick={() => {
                        setIsopen(true);
                        setType("check-in");
                      }}
                    >
                      Check In
                    </PrimaryButton>
                  )
                )}
              </div>
            )}
        </>
      )}

      <SidebarOptions title={"Edit Reservation"}>
        <AddReservation
          type={reservation?.reservable?.type}
          workPeriod={merchantDetails?.data?.merchant?.work_period}
          reservation={reservation}
        />
      </SidebarOptions>

      <Modal isOpen={isOpen} onClose={handleClose} className="max-w-lg">
        <div className="grid min-h-[20vh] place-items-center space-y-8">
          <FaCircleQuestion className="text-6xl text-primary" />

          <p className="text-center text-lg">
            Are you sure you want to{" "}
            <span className="font-bold">
              {type === "check-in"
                ? "check in"
                : type === "check-out"
                  ? "check out"
                  : type === "cancel"
                    ? "cancel"
                    : "make payment for"}
            </span>{" "}
            this reservation?
          </p>

          <div className="flex gap-4 pb-4 max-sm:mt-5 max-sm:flex-col">
            <PrimaryButton
              onClick={handleClose}
              disabled={isLoading}
              variant="transparent"
            >
              No, Cancel
            </PrimaryButton>

            <PrimaryButton
              onClick={() => handleUpdate(type)}
              disabled={
                isLoading || checkinCheckoutCancelReservation?.isPending
              }
            >
              {isLoading || checkinCheckoutCancelReservation?.isPending ? (
                <LegacySpinner />
              ) : (
                "Yes"
              )}
            </PrimaryButton>
          </div>
        </div>
      </Modal>

      <PaymentConfirmationModal
        amount={subTotal + tax}
        loading={payment.isPending}
        isOpen={showConfirmModal}
        onClose={() => setShowConfirmModal(false)}
        onConfirm={confirmPayment}
      />
    </div>
  );
}

export default Booked;
