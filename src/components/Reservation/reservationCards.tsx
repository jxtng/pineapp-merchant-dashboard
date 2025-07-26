import { reservationCategorySchema } from "@/lib/schemas";
import { Field, FieldProps, Form, Formik } from "formik";
import { PrimaryInput } from "../inputs/input";
import { useReservationMutations } from "@/hooks/dashboardQueries/reservationQueries";
import LegacySpinner from "../spinner";
import { PrimaryButton } from "../button/button";
import { FaPen } from "react-icons/fa";
import { addCommasToNumber } from "@/lib/utils";
import { format } from "date-fns";
import { FiInfo } from "react-icons/fi";
import { Tooltip } from "@mui/material";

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
      name: values.name,
      columns: parseInt(values.columns, 10),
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

              <div className="mt-[20px] flex items-center justify-end gap-4">
                <button
                  onClick={handleClose}
                  className="text-[16px] leading-[24px] font-medium text-neutral-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={createCategoryMutation.isPending}
                  className="w-fit rounded-[10px] bg-primary px-[50px] py-[20px] text-[16px] leading-[24px] font-medium text-white"
                >
                  {createCategoryMutation.isPending ? (
                    <LegacySpinner />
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
    (item: any) => item.name === values.reserved_for_name,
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
              (1000 * 60 * 60),
          ),
        )
      : 1;

  const subTotal = tableOrRoomDetails?.price
    ? tableOrRoomDetails?.price * duration
    : 1000;

  return (
    <div className="flex flex-col gap-5 divide-y px-4">
      <div className="space-y-3">
        <h3 className="inline-flex items-center gap-2 text-xl capitalize">
          {`${type.charAt(0).toUpperCase() + type.slice(1)}, ${
            values.reserved_for_name
          }`}
          : {values.customer_details.full_name}
        </h3>

        <div className="flex items-center justify-between gap-4">
          <span
            className={`${
              values.status === "checked-in" || values.status === "checked-out"
                ? "bg-green-100 text-green-800"
                : values.status === "cancelled"
                  ? "bg-red-100 text-red-800"
                  : "bg-[#FFEDBE] text-yellow-800"
            } flex items-center gap-2 rounded px-2 py-1 text-sm font-light capitalize`}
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

        {filterOption.name && (
          <>
            <p className="font-semibold">Level/Floor</p>
            <p className="capitalize">{filterOption.name}</p>
          </>
        )}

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
        <div className="flex items-center justify-between">
          <span className="text-gray-600">Subtotal</span>
          <span>₦{addCommasToNumber(subTotal)}</span>
        </div>
        <div className="flex items-center justify-between border-t pt-2">
          <div className="flex items-center gap-2">
            <span className="font-semibold">Total</span>
            <Tooltip
              title="Tax and service fee will be added when processing payment"
              arrow
              placement="top"
            >
              <span className="cursor-help">
                <FiInfo className="text-gray-400 hover:text-gray-600" />
              </span>
            </Tooltip>
          </div>
          <span className="font-semibold">₦{addCommasToNumber(subTotal)}</span>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between gap-4">
        <button
          onClick={() => setShowPreview(false)}
          className="text-[16px] leading-[24px] font-medium text-neutral-800"
        >
          Back
        </button>
        <PrimaryButton
          disabled={isLoading}
          onClick={() => handlePay("CARD", subTotal)}
        >
          {isLoading ? <LegacySpinner /> : "Proceed to Payment"}
        </PrimaryButton>
      </div>
    </div>
  );
};
