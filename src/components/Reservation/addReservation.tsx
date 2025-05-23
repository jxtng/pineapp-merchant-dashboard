"use client";
import { useState, useEffect } from "react";
import { PrimaryInput } from "@/src/components/inputs/input";
import Select from "@/src/components/select/select";
import { sidebarOptionAtom } from "@/src/store/uiAtoms";
import { Field, FieldProps, Form, FormikProvider, useFormik } from "formik";
import { useSetAtom } from "jotai";
import { PrimaryButton } from "../button/button";
import { ReservationPreview } from "./reservationCards";
import {
  useGetReservables,
  useReservationMutations,
} from "@/src/hooks/dashboardQueries/reservationQueries";
import useDebounce from "@/src/hooks/useDebounce";
import { newReservationSchema } from "@/src/utils/schemas";
import TimeInput from "../inputs/timeInput";
import { RESERVATION_STATUS } from "@/src/utils/constants";
import dayjs from "dayjs";
import Spinner from "../spinner";
import { usePayment } from "@/src/hooks/usePayment";
import { toast } from "react-hot-toast";
import Modal, { useModal } from "@/src/components/modals/modal";
import { PaymentConfirmationModal } from "@/src/components/modals/PaymentConfirmationModal";
import { usePaystackPopup } from "@/src/hooks/usePaystackPopup";
import { calculateServiceCharge } from "@/src/utils/function";

const AddReservation = ({
  type,
  filterOption,
  workPeriod,
  reservation,
}: {
  reservation?: any;
  type: "table" | "room";
  filterOption?: any;
  workPeriod: {
    open_time: string;
    close_time: string;
  };
}) => {
  const setOpensideBar = useSetAtom(sidebarOptionAtom);
  const [inputValue, setInputValue] = useState("");
  const debouncedInputValue = useDebounce(inputValue, 700);
  const [showPreview, setShowPreview] = useState(false);
  const { data, isLoading } = useGetReservables(1, {
    type,
    query: debouncedInputValue,
  });
  const payment = usePayment();
  const { isOpen, openModal, closeModal } = useModal();
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [paymentData, setPaymentData] = useState<{
    data: any;
    amount: number;
    serviceCharge: number;
    totalWithServiceCharge: number;
  } | null>(null);
  const [dateTimeError, setDateTimeError] = useState<string | null>(null);

  const {
    createReservationMutation,
    updateReservationMutation,
    updateReservationTableOrRoomMutation,
  } = useReservationMutations();

  const options =
    data?.reservables?.map((reservable: any) => ({
      label: reservable.name,
      value: reservable._id,
    })) || [];

  const initialValues = {
    reserved_for: type,
    reserved_for_name: reservation?.reservable?.name ?? "",
    reservable: reservation?.reservable?._id ?? "",
    checkin_date: reservation
      ? dayjs(reservation?.start_time).format("YYYY-MM-DD")
      : "",
    checkin_time: reservation
      ? dayjs(reservation?.start_time).format("hh:mm")
      : "",
    checkout_date: reservation
      ? dayjs(reservation?.end_time).format("YYYY-MM-DD")
      : "",
    checkout_time: reservation
      ? dayjs(reservation?.end_time).format("hh:mm")
      : "",
    status: reservation?.status ?? "pending",
    expected_number_of_guests: reservation?.expected_number_of_guests ?? "",
    third_party_contact: {
      name: reservation?.third_party_contact?.name ?? "",
      phone_number: reservation?.third_party_contact?.phone_number ?? "",
    },
    customer_details: {
      title: reservation?.customer_details?.title ?? "",
      full_name: reservation?.customer_details?.full_name ?? "",
      id_type: reservation?.customer_details?.id_type ?? "",
      id_number: reservation?.customer_details?.id_number ?? "",
      phone_number: reservation?.customer_details?.phone_number ?? "",
      email_address: reservation?.customer_details?.email_address ?? "",
    },
    other_details: reservation?.other_details ?? "",
  };

  const validateDateTimes = (values: typeof initialValues) => {
    if (
      values.checkin_date &&
      values.checkin_time &&
      values.checkout_date &&
      values.checkout_time
    ) {
      const checkinDateTime = new Date(
        `${values.checkin_date}T${values.checkin_time}`
      );
      const checkoutDateTime = new Date(
        `${values.checkout_date}T${values.checkout_time}`
      );

      if (
        !isNaN(checkinDateTime.getTime()) &&
        !isNaN(checkoutDateTime.getTime())
      ) {
        if (checkoutDateTime <= checkinDateTime) {
          return "Check-out date and time must be after check-in date and time";
        }
      }
    }
    return null;
  };

  const formik = useFormik({
    initialValues,
    validationSchema: newReservationSchema,
    enableReinitialize: true,
    onSubmit: () => {
      const dateTimeValidationError = validateDateTimes(formik.values);
      if (dateTimeValidationError) {
        setDateTimeError(dateTimeValidationError);
        return;
      }

      if (reservation) {
        handleCreateReservation();
      } else {
        setShowPreview(true);
      }
    },
  });

  useEffect(() => {
    if (
      formik.values.checkin_date &&
      formik.values.checkin_time &&
      formik.values.checkout_date &&
      formik.values.checkout_time
    ) {
      const error = validateDateTimes(formik.values);
      setDateTimeError(error);
    } else {
      setDateTimeError(null);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    formik.values.checkin_date,
    formik.values.checkin_time,
    formik.values.checkout_date,
    formik.values.checkout_time,
  ]);

  const closeForm = () => {
    setOpensideBar(false);
  };

  const resetForm = () => {
    formik.resetForm();
    setShowPreview(false);
    setDateTimeError(null);
    setInputValue("");
  };

  const handleCreateReservation = (paymentMethod?: string, amount?: number) => {
    const {
      checkin_date,
      checkin_time,
      checkout_date,
      checkout_time,
      ...rest
    } = formik.values;

    const newData = {
      ...rest,
      expected_number_of_guests: formik.values
        .expected_number_of_guests as unknown as number,
      start_time: `${checkin_date}T${checkin_time}`,
      end_time: `${checkout_date}T${checkout_time}`,
      payment_method: paymentMethod,
    };

    if (reservation) {
      updateReservationTableOrRoomMutation.mutateAsync({
        _id: reservation?._id,
        ...newData,
      });
    } else {
      createReservationMutation.mutateAsync(newData).then((res: any) => {
        resetForm();

        handlePayment(res?.reservation, Number(amount));
      });
    }
  };

  const handlePayment = (data: any, amount: number) => {
    const serviceCharge = calculateServiceCharge(amount);
    const totalWithServiceCharge = amount + serviceCharge;
    setPaymentData({ data, amount, serviceCharge, totalWithServiceCharge });
    setShowConfirmModal(true);
  };

  const paystackPopup = usePaystackPopup();

  const confirmPayment = () => {
    if (!paymentData) return;

    payment.mutate(
      {
        amount: paymentData.totalWithServiceCharge,
        type: "RESERVATION",
        reservation_id: paymentData.data._id,
      },
      {
        onSuccess: (response) => {
          setShowConfirmModal(false);
          const accessCode = response?.paymentInfo?.data?.access_code;
          if (accessCode) {
            paystackPopup(accessCode, {
              onSuccess: () => {
                updateReservationMutation.mutateAsync({
                  id: paymentData.data._id,
                  status: RESERVATION_STATUS.CONFIRMED,
                });
              },
              onCancel: () => {
                toast.error("Payment cancelled");
                openModal();
              },
            });
          } else {
            toast.success("Payment initiated successfully");
            updateReservationMutation.mutateAsync({
              id: paymentData.data._id,
              status: RESERVATION_STATUS.CONFIRMED,
            });
          }
        },
        onError: (error: any) => {
          toast.error(error?.message || "Payment failed");
          openModal();
        },
      }
    );
  };

  if (
    updateReservationMutation.isSuccess ||
    updateReservationTableOrRoomMutation.isSuccess
  ) {
    closeForm();
  }
  return (
    <>
      <div className="flex flex-col gap-5 px-4">
        {showPreview ? (
          <>
            <ReservationPreview
              values={formik.values}
              setShowPreview={setShowPreview}
              type={type}
              filterOption={data}
              handlePay={handleCreateReservation}
              isLoading={
                createReservationMutation.isPending ||
                updateReservationMutation.isPending
              }
            />
          </>
        ) : (
          <FormikProvider value={formik}>
            <Form className="flex flex-col gap-5">
              <Select
                onSelect={(option: { label: string; value: string }) => {
                  formik.setFieldValue(`reserved_for_name`, option.label);
                  formik.setFieldValue(`reservable`, option.value);
                }}
                variant="coloured"
                type="text"
                value={formik.values.reserved_for_name}
                name={`reserved_for_name`}
                label={`${type === "table" ? "Select Table" : "Select Room"} *`}
                placeholder={
                  type === "table"
                    ? "Select a table (e.g., Table 3B)"
                    : "Select a room (e.g., Executive Suite 101)"
                }
                options={options}
                onBlur={formik.handleBlur}
                apiSearch={true}
                setApiSearchTerm={setInputValue}
                apiSearchTerm={inputValue}
                isLoading={isLoading}
              />
              <Field name="expected_number_of_guests">
                {({ field, meta }: FieldProps) => (
                  <PrimaryInput
                    placeholder="Enter number of guests (e.g., 2)"
                    label="Expected Number of Guest *"
                    variant="plain"
                    type="number"
                    {...field}
                    disabled={Boolean(reservation)}
                    error={meta.touched && meta.error ? meta.error : ""}
                  />
                )}
              </Field>
              <div className="grid grid-cols-2 gap-5">
                <Field name={`checkin_date`}>
                  {({ field, meta }: FieldProps) => (
                    <PrimaryInput
                      type="date"
                      placeholder="Select check-in date"
                      label="Check in date *"
                      variant="coloured"
                      {...field}
                      disabled={Boolean(reservation)}
                      error={meta.touched && meta.error ? meta.error : ""}
                    />
                  )}
                </Field>
                <Field name={`checkin_time`}>
                  {({ field, meta }: FieldProps) => (
                    <TimeInput
                      minTime={workPeriod?.open_time}
                      maxTime={workPeriod?.close_time}
                      label="Check in Time *"
                      placeholder="Select time"
                      name="checkin_time"
                      value={field.value}
                      disabled={Boolean(reservation)}
                      onChange={(val: string) =>
                        formik.setFieldValue(`checkin_time`, val)
                      }
                      error={meta.touched && meta.error ? meta.error : ""}
                    />
                  )}
                </Field>
                <Field name={`checkout_date`}>
                  {({ field, meta }: FieldProps) => (
                    <PrimaryInput
                      type="date"
                      placeholder="Select check-out date"
                      label="Check out date *"
                      variant="coloured"
                      {...field}
                      disabled={Boolean(reservation)}
                      error={meta.touched && meta.error ? meta.error : ""}
                    />
                  )}
                </Field>
                <Field name={`checkout_time`}>
                  {({ field, meta }: FieldProps) => (
                    <TimeInput
                      minTime={workPeriod?.open_time}
                      maxTime={workPeriod?.close_time}
                      label="Check Out Time *"
                      placeholder="Select time"
                      name="checkout_time"
                      value={field.value}
                      disabled={Boolean(reservation)}
                      onChange={(val: string) =>
                        formik.setFieldValue(`checkout_time`, val)
                      }
                      error={meta.touched && meta.error ? meta.error : ""}
                    />
                  )}
                </Field>
              </div>
              {dateTimeError && (
                <div className="text-red-500 text-sm">{dateTimeError}</div>
              )}
              <Field name="third_party_contact.name">
                {({ field, meta }: FieldProps) => (
                  <PrimaryInput
                    placeholder="Enter name if booking for someone else"
                    label="Reservation is for (3rd party name)"
                    variant="plain"
                    {...field}
                    disabled={Boolean(reservation)}
                    error={meta.touched && meta.error ? meta.error : ""}
                  />
                )}
              </Field>
              <Field name="third_party_contact.phone_number">
                {({ field, meta }: FieldProps) => (
                  <PrimaryInput
                    placeholder="Enter 11-digit phone number (e.g., 08012345678)"
                    label="Contact Number of the third Party"
                    variant="plain"
                    {...field}
                    disabled={Boolean(reservation)}
                    error={meta.touched && meta.error ? meta.error : ""}
                  />
                )}
              </Field>
              <Field name="other_details">
                {({ field, meta }: FieldProps) => (
                  <PrimaryInput
                    placeholder="Any special requests or arrangements needed? (e.g., Corner table, Wheelchair access)"
                    label="Other Reservation Details (Instructions)"
                    type="textarea"
                    variant="plain"
                    {...field}
                    disabled={Boolean(reservation)}
                    error={meta.touched && meta.error ? meta.error : ""}
                  />
                )}
              </Field>
              <div className="pt-6 flex flex-col gap-5">
                <h2>Customer's Details</h2>
                <Field name="customer_details.title">
                  {({ field, meta }: FieldProps) => (
                    <PrimaryInput
                      placeholder="E.g., Mr, Mrs, Dr, Chief"
                      label="Title *"
                      variant="plain"
                      {...field}
                      disabled={Boolean(reservation)}
                      error={meta.touched && meta.error ? meta.error : ""}
                    />
                  )}
                </Field>
                <Field name="customer_details.full_name">
                  {({ field, meta }: FieldProps) => (
                    <PrimaryInput
                      placeholder="Enter customer's complete name"
                      label="Full Name *"
                      variant="plain"
                      {...field}
                      disabled={Boolean(reservation)}
                      error={meta.touched && meta.error ? meta.error : ""}
                    />
                  )}
                </Field>
                <Select
                  onSelect={(option: { label: string; value: string }) => {
                    formik.setFieldValue(
                      `customer_details.id_type`,
                      option.value
                    );
                  }}
                  value={formik.values.customer_details.id_type}
                  variant="coloured"
                  type="text"
                  name={`customer_details.id_type`}
                  label="Customer's ID *"
                  placeholder="Select an ID type"
                  disabled={Boolean(reservation)}
                  options={[
                    { label: "Voter's Card", value: "other" },
                    { label: "Driver's License", value: "driver_license" },
                    { label: "National ID", value: "national_id" },
                    { label: "Passport", value: "passport" },
                  ]}
                  onBlur={formik.handleBlur}
                />
                <Field name="customer_details.id_number">
                  {({ field, meta }: FieldProps) => (
                    <PrimaryInput
                      placeholder="Enter the ID number from the selected ID"
                      label="Customer's ID Number *"
                      variant="plain"
                      {...field}
                      disabled={Boolean(reservation)}
                      error={meta.touched && meta.error ? meta.error : ""}
                    />
                  )}
                </Field>
                <div className="grid grid-cols-2 gap-2">
                  <Field name="customer_details.phone_number">
                    {({ field, meta }: FieldProps) => (
                      <PrimaryInput
                        placeholder="11-digit format (e.g., 08012345678)"
                        label="Phone Number *"
                        variant="plain"
                        {...field}
                        disabled={Boolean(reservation)}
                        error={meta.touched && meta.error ? meta.error : ""}
                      />
                    )}
                  </Field>
                  <Field name="customer_details.email_address">
                    {({ field, meta }: FieldProps) => (
                      <PrimaryInput
                        placeholder="name@example.com"
                        label="Email Address *"
                        variant="plain"
                        {...field}
                        disabled={Boolean(reservation)}
                        error={meta.touched && meta.error ? meta.error : ""}
                      />
                    )}
                  </Field>
                </div>
              </div>
              <PrimaryButton type="submit">
                {updateReservationTableOrRoomMutation.isPending && <Spinner />}
                {reservation ? "Update" : "Preview Reservation"}
              </PrimaryButton>
            </Form>
          </FormikProvider>
        )}
      </div>

      <Modal isOpen={isOpen} onClose={closeModal}>
        <div className="p-6 text-center">
          <h3 className="text-2xl font-medium mb-4">Payment Failed</h3>
          <p className="text-gray-600 mb-4">
            The reservation has been created successfully, but the payment was
            not completed.
          </p>
          <p className="text-gray-600 mb-4">
            You can retry the payment in the reservation details page or contact
            support if the issue persists.
          </p>
          <PrimaryButton
            type="button"
            onClick={() => {
              closeModal();
              setOpensideBar(false);
            }}
            variant="transparent"
          >
            Close
          </PrimaryButton>
        </div>
      </Modal>

      <PaymentConfirmationModal
        isOpen={showConfirmModal}
        onClose={() => setShowConfirmModal(false)}
        onConfirm={confirmPayment}
        amount={paymentData?.totalWithServiceCharge || 0}
        loading={payment.isPending}
      />
    </>
  );
};

export default AddReservation;
