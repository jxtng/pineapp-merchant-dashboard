import { reservationCategorySchema } from "@/src/utils/schemas";
import { Field, FieldProps, Form, Formik } from "formik";
import { PrimaryInput } from "../inputs/input";
import { useReservationMutations } from "@/src/hooks/dashboardQueries/reservationQueries";
import Spinner from "../spinner";
import { PrimaryButton } from "../button/button";
import { FaPen } from "react-icons/fa";
import Image from "next/image";
import thumb from "@/src/assets/dashboardIcons/thumb.svg";
import { stIcons } from "@/src/assets/icons";
import { addCommasToNumber, classNames } from "@/src/utils/function";
import { useState } from "react";
import { BsCheck } from "react-icons/bs";
import { format } from "date-fns";

export const ReservationCategoryCards = ({
  data,
  type,
  handleClose,
}: {
  data?: Record<string, any> | null;
  handleClose: () => void;
  type: "table" | "room";
}) => {
  const { createCategoryMutation } = useReservationMutations();
  const initialValues = {
    name: data?.name ?? "",
    columns: data?.columns ?? "",
    type: type,
  };
  const handleSubmit = async (values: any) => {
    createCategoryMutation.mutateAsync({
      ...values,
      name: values.name.toLowerCase(),
    });
  };
  if (createCategoryMutation.isSuccess) {
    handleClose();
  }
  return (
    <Formik
      initialValues={initialValues}
      onSubmit={handleSubmit}
      validationSchema={reservationCategorySchema}
      enableReinitialize={true}
    >
      {() => {
        return (
          <Form>
            <div className="flex flex-col gap-2">
              <Field name="name">
                {({ field, meta }: FieldProps) => (
                  <PrimaryInput
                    placeholder="Enter space name"
                    label="New Space Name"
                    {...field}
                    error={meta.touched && meta.error ? meta.error : ""}
                  />
                )}
              </Field>
              <Field name="columns">
                {({ field, meta }: FieldProps) => (
                  <PrimaryInput
                    placeholder="eg. 12"
                    label="Add number of Rows"
                    type="number"
                    {...field}
                    error={meta.touched && meta.error ? meta.error : ""}
                  />
                )}
              </Field>

              <div className="flex justify-end items-center gap-4 mt-[20px]">
                <button
                  onClick={handleClose}
                  className="text-black text-[16px] font-[500] leading-[24px]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={createCategoryMutation.isPending}
                  className="bg-mid-green w-fit px-[50px] py-[20px] rounded-[10px] text-white text-[16px] font-[500] leading-[24px]"
                >
                  {createCategoryMutation.isPending ? (
                    <Spinner />
                  ) : data ? (
                    "Update"
                  ) : (
                    "Save"
                  )}
                </button>
              </div>
            </div>
          </Form>
        );
      }}
    </Formik>
  );
};
const cardDetails = [
  { name: "Cash", icon: stIcons["debit"]() },
  { name: "Debit Card", icon: stIcons["cash"]() },
  { name: "Transfer", icon: stIcons["qrCode"]() },
];
export const ReservationPreview = ({
  type,
  values,
  setShowPreview,
  filterOption,
  isLoading,
  handlePay,
}: {
  type: string;
  values: Record<string, any>;
  setShowPreview: (x: boolean) => void;
  filterOption: any;
  isLoading: boolean;
  handlePay: (x: string, y: number) => void;
}) => {
  const [makePayment, setMakePayment] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("");
  const tableOrRoomDetails = filterOption.reservables?.find(
    (item: any) => item.name === values.reserved_for_name
  );

  // Parse check-in and check-out date/times  // Ensure time values are in HH:mm format
  const formatTime = (time: string) => time.padStart(5, "0");

  const checkinDateTime =
    values.checkin_date && values.checkin_time
      ? new Date(`${values.checkin_date}T${formatTime(values.checkin_time)}`)
      : null;
  const checkoutDateTime =
    values.checkout_date && values.checkout_time
      ? new Date(`${values.checkout_date}T${formatTime(values.checkout_time)}`)
      : null;

  // Calculate duration only if both dates are valid
  const duration =
    checkinDateTime &&
    checkoutDateTime &&
    !isNaN(checkinDateTime.getTime()) &&
    !isNaN(checkoutDateTime.getTime())
      ? Math.max(
          1,
          Math.round(
            (checkoutDateTime.getTime() - checkinDateTime.getTime()) /
              (1000 * 60 * 60)
          )
        )
      : 1;

  console.log(
    "Check-in:",
    checkinDateTime,
    "Check-out:",
    checkoutDateTime,
    "Duration:",
    duration
  );

  const subTotal = tableOrRoomDetails?.price
    ? tableOrRoomDetails?.price * duration
    : 0;
  const tax = subTotal * 0.05;
  const total = subTotal + tax;

  return (
    <div className="flex flex-col gap-5 px-4 divide-y">
      <div className="space-y-3">
        <div className="flex justify-between items-center">
          <h3 className="text-xl inline-flex gap-2 items-center capitalize">
            {`${type.charAt(0).toUpperCase() + type.slice(1)}, ${
              values.reserved_for_name
            }`}
            : {values.customer_details.full_name}
            <FaPen
              onClick={() => setShowPreview(false)}
              className="cursor-pointer"
            />
          </h3>
          <span className="bg-[#FFEDBE] text-yellow-800 px-2 py-1 rounded flex items-center gap-2 font-light text-sm">
            <BsCheck /> Pending
          </span>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <p>{values.customer_details.email_address}</p>
          <p className="text-right">{values.customer_details.phone_number}</p>
          <p>{`Reserved For: ${values.third_party_contact.name}`}</p>
          <p className="text-right">
            {values.third_party_contact.phone_number}
          </p>
        </div>
        {/* eee. LLL do YYYY */}
        <p>{`${format(new Date(values.checkin_date), "eee. LLL do, yyyy")}, ${
          values.checkin_time
        }`}</p>
      </div>
      <div className="grid grid-cols-2 gap-4 pt-5">
        <p className="font-semibold">Reserved Spot</p>
        <p>{values.reserved_for_name}</p>

        <p className="font-semibold">Level/Floor</p>
        <p>{filterOption.name}</p>

        <p className="font-semibold">Check-in Date</p>
        <p>{values.checkin_date}</p>

        <p className="font-semibold">Duration</p>
        <p>{`${duration}hrs`}</p>

        <p className="font-semibold">Check-out Date</p>
        <p>{values.checkout_date}</p>
      </div>
      <div className="grid grid-cols-2 pt-4">
        <p className="font-semibold">Sub Total</p>
        <p className="text-right">₦{addCommasToNumber(subTotal)}</p>
        <p className="font-semibold">Purchase Tax (5%)</p>
        <p className="text-right">₦{addCommasToNumber(tax)}</p>
      </div>
      <div className="flex-1 pt-4">
        <div className="grid grid-cols-2">
          <p className="font-semibold text-xl mt-2">Total</p>
          <p className="text-xl text-right">₦{addCommasToNumber(total)}</p>
        </div>

        <div className="items-center  justify-center h-auto w-full flex flex-col mt-10 gap-4">
          {!makePayment ? (
            <>
              {/* <Image src={thumb} alt="thumb" /> */}
              <p className="text-center">Approve Order</p>
            </>
          ) : (
            <div className="w-full">
              Payment Method
              <div className="grid grid-cols-3 gap-4">
                {cardDetails.map((item, i) => (
                  <div
                    className="group"
                    key={i}
                    onClick={() => setPaymentMethod(item.name)}
                  >
                    <div
                      className={classNames(
                        item.name === paymentMethod
                          ? "text-green border-green"
                          : "text-[#5E5E5E]",
                        "rounded-[8px] border-[1px] border-[#D9D9D9] group-hover:border-green group-hover:text-green h-16 lg:h-[6.27rem] grid place-items-center"
                      )}
                    >
                      {item.icon}
                    </div>
                    <p
                      className={classNames(
                        item.name === paymentMethod
                          ? "text-green font-bold"
                          : "",
                        "text-center group-hover:text-green group-hover:font-bold"
                      )}
                    >
                      {item.name}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          <PrimaryButton
            onClick={() =>
              makePayment
                ? handlePay(paymentMethod, total)
                : setMakePayment(true)
            }
            disabled={(makePayment && !paymentMethod) || isLoading}
          >
            {makePayment ? "Process Transaction" : "Make Payment"}
          </PrimaryButton>
        </div>
      </div>
    </div>
  );
};
