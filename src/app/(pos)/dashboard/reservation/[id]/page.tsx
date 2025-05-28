"use client";
import reserverImg from "@/src/assets/dashboardIcons/reserved.jpg";
import AddReservation from "@/src/components/Reservation/addReservation";
import { PrimaryButton } from "@/src/components/button/button";
import SidebarOptions from "@/src/components/layouts/sidebarOptions";
import Modal from "@/src/components/modals/modal";
import { PaymentConfirmationModal } from "@/src/components/modals/PaymentConfirmationModal";
import Spinner from "@/src/components/spinner";
import ReservationCards from "@/src/components/statCards/reservationCards";
import {
  useReservationMutations,
  useSingleReservation,
} from "@/src/hooks/dashboardQueries/reservationQueries";
import { useMerchantProfile } from "@/src/hooks/dashboardQueries/useSettings";
import { usePayment } from "@/src/hooks/usePayment";
import { sidebarOptionAtom } from "@/src/store/uiAtoms";
import { RESERVATION_STATUS } from "@/src/utils/constants";
import dayjs from "dayjs";
import { useSetAtom } from "jotai";
import Image from "next/image";
import { useParams } from "next/navigation";
import { useState } from "react";
import { toast } from "react-hot-toast";
import { FaCircleQuestion } from "react-icons/fa6";
import { usePaystackPopup } from "@/src/hooks/usePaystackPopup";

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
  const paystackPopup = usePaystackPopup();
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
              "hour"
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
          const accessCode = response?.paymentInfo?.data?.access_code;
          if (accessCode) {
            paystackPopup(accessCode, {
              onSuccess: () => {
                updateReservationMutation.mutateAsync({
                  id: reservation._id,
                  status: RESERVATION_STATUS.CONFIRMED,
                });
              },
              onCancel: () => {
                toast.error("Payment cancelled");
              },
            });
          } else {
            toast.success("Payment initiated successfully");
            updateReservationMutation.mutateAsync({
              id: reservation._id,
              status: RESERVATION_STATUS.CONFIRMED,
            });
          }
        },
        onError: (error: any) => {
          toast.error(error?.message || "Payment failed");
        },
      }
    );
  };

  return (
    <div className="flex flex-col w-full items-start">
      <div className="w-full flex items-center justify-center h-[20vh] xl:h-[30vh] overflow-hidden rounded-xl mb-10 relative">
        <Image src={reserverImg} alt={"reservation"} className="w-full" />

        <div className="absolute bottom-4 left-4 bg-white px-4 py-2 rounded-lg shadow-sm">
          <p className="text-primary text-lg font-semibold capitalize">
            {reservation?.reservable?.name || "Loading..."}
          </p>
        </div>
      </div>
      {isLoading ? (
        <Spinner />
      ) : (
        <>
          <div className="w-full mb-8">
            <p className="text-[25px] font-[500] leading-[35.7px] text-neutral-800 font-manrope mb-4">
              Reservation Details
            </p>
            <ReservationCards
              className="grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6"
              data={reservation_det}
            />
          </div>
          <div className="w-full mb-8">
            <p className="text-[25px] font-[500] leading-[35.7px] text-neutral-800 font-manrope mb-4">
              Customer Details
            </p>
            <ReservationCards
              className="grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6"
              data={customer_details}
            />
          </div>
          <div className="w-full mb-8">
            <p className="text-[25px] font-[500] leading-[35.7px] text-neutral-800 font-manrope mb-4">
              Additional Information
            </p>
            <div className="bg-primary/[4%] py-6 px-4 overflow-auto no-scrollbar rounded-[10px] w-full h-auto border-[1px] border-primary/[4%]">
              {additional_info?.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {additional_info.map((info, i) => (
                    <div className="w-full" key={i}>
                      <p className="text-[14px] leading-[21px] font-[500] text-primary mb-2">
                        {info.title}
                      </p>
                      <p className="text-neutral-800 text-[14px] leading-[21px] font-[300]">
                        {info.text}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-neutral-800 text-[14px] leading-[21px] font-[300]">
                  No additional information available
                </p>
              )}
            </div>
          </div>

          {reservation?.status !== "cancelled" &&
            reservation?.status !== "completed" && (
              <div className="flex flex-wrap gap-4 items-center w-full *:w-fit justify-end mt-8">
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
                    <div className="inline-block bg-green-100 text-primary px-4 py-3 border-primary/50 border rounded-md font-medium">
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
        <div className="min-h-[20vh] grid place-items-center space-y-8">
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

          <div className="flex gap-4 max-sm:flex-col max-sm:mt-5 pb-4">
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
                <Spinner />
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
