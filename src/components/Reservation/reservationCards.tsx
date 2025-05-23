import { reservationCategorySchema } from "@/src/utils/schemas";
import { Field, FieldProps, Form, Formik } from "formik";
import { PrimaryInput } from "../inputs/input";
import { useReservationMutations } from "@/src/hooks/dashboardQueries/reservationQueries";
import Spinner from "../spinner";
import { PrimaryButton } from "../button/button";
import { FaPen } from "react-icons/fa";
import {
  addCommasToNumber,
  calculateServiceCharge,
} from "@/src/utils/function";
import { format } from "date-fns";
import ServiceChargeTooltip from "../ServiceChargeTooltip";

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
                  className="text-neutral-800 text-[16px] font-[500] leading-[24px]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={createCategoryMutation.isPending}
                  className="bg-primary w-fit px-[50px] py-[20px] rounded-[10px] text-white text-[16px] font-[500] leading-[24px]"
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

  const subTotal = tableOrRoomDetails?.price
    ? tableOrRoomDetails?.price * duration
    : 1000;
  const tax = subTotal * 0.05;
  const serviceCharge = calculateServiceCharge(subTotal);
  const total = subTotal + tax + serviceCharge; // Include service charge in total

  return (
    <div className="flex flex-col gap-5 px-4 divide-y">
      <div className="space-y-3">
        <h3 className="text-xl inline-flex gap-2 items-center capitalize">
          {`${type.charAt(0).toUpperCase() + type.slice(1)}, ${
            values.reserved_for_name
          }`}
          : {values.customer_details.full_name}
        </h3>

        <div className="flex justify-between items-center gap-4">
          <span
            className={`${
              values.status === "checked-in" || values.status === "checked-out"
                ? "bg-green-100 text-green-800"
                : values.status === "cancelled"
                ? "bg-red-100 text-red-800"
                : "bg-[#FFEDBE] text-yellow-800"
            } px-2 py-1 rounded flex items-center gap-2 font-light text-sm capitalize`}
          >
            {values.status}
          </span>
          <FaPen
            onClick={() => setShowPreview(false)}
            className="cursor-pointer"
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <p>{values.customer_details.email_address}</p>

          <p className="text-right">{values.customer_details.phone_number}</p>

          {values.third_party_contact?.name && (
            <p>Reserved For: {values.third_party_contact.name}</p>
          )}

          {values.third_party_contact?.phone_number && (
            <p className="text-right">
              {values.third_party_contact.phone_number}
            </p>
          )}
        </div>

        <p>{`${format(new Date(values.checkin_date), "eee. LLL do, yyyy")}, ${
          values.checkin_time
        }`}</p>
      </div>

      <div className="grid grid-cols-2 gap-4 pt-5">
        <p className="font-semibold">Reserved Spot</p>
        <p className="capitalize">{values.reserved_for_name}</p>

        <p className="font-semibold">Level/Floor</p>
        <p className="capitalize">{filterOption.name}</p>

        <p className="font-semibold">Check-in Date</p>
        <p>{values.checkin_date}</p>

        <p className="font-semibold">Check-out Date</p>
        <p>{values.checkout_date}</p>

        <p className="font-semibold">Duration</p>
        <p>{`${duration}hrs`}</p>

        <p className="font-semibold">Check-in Time</p>
        <p>{values.checkin_time}</p>

        <p className="font-semibold">Check-out Time</p>
        <p>{values.checkout_time}</p>

        <p className="font-semibold">
          {type === "room" ? "Room Price" : "Table Price"}
        </p>
        <p className="text-right">
          ₦{addCommasToNumber(tableOrRoomDetails?.price) ?? 0}
        </p>
      </div>

      <div className="space-y-4 pt-5">
        <div className="flex justify-between items-center">
          <span className="text-gray-600">Subtotal</span>
          <span>₦{addCommasToNumber(subTotal)}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-gray-600">Tax (5%)</span>
          <span>₦{addCommasToNumber(tax)}</span>
        </div>
        <div className="flex justify-between items-center">
          <ServiceChargeTooltip>
            <span className="text-gray-600 whitespace-nowrap">
              Service Charge
            </span>
          </ServiceChargeTooltip>
          <span>₦{addCommasToNumber(serviceCharge)}</span>
        </div>
        <div className="flex justify-between items-center pt-2 border-t">
          <span className="font-semibold">Total</span>
          <span className="font-semibold">₦{addCommasToNumber(total)}</span>
        </div>
      </div>

      <div className="flex justify-between items-center gap-4 mt-4">
        <button
          onClick={() => setShowPreview(false)}
          className="text-neutral-800 text-[16px] font-[500] leading-[24px]"
        >
          Back
        </button>
        <PrimaryButton
          disabled={isLoading}
          onClick={() => handlePay("CARD", total)}
        >
          {isLoading ? <Spinner /> : "Proceed to Payment"}
        </PrimaryButton>
      </div>
    </div>
  );
};
