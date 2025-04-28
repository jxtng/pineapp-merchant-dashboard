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
import { notify } from "@/src/utils/function";
import dayjs from "dayjs";
import Spinner from "../spinner";
import { usePayment } from "@/src/hooks/usePayment";
import { toast } from "react-hot-toast";
import Modal, { useModal } from "@/src/components/modals/modal";
import { PaymentConfirmationModal } from "@/src/components/modals/PaymentConfirmationModal";
import { SuccessfulPaymentModal } from "../modals/successfulPaymentModal";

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
  } | null>(null);
  const [paymentUrl, setPaymentUrl] = useState("");
  const [paymentInitiated, setPaymentInitiated] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const {
    createReservationMutation,
    updateReservationMutation,
    updateReservationTableOrRoomMutation,
  } = useReservationMutations();
  const options =
    data?.reservables?.map((reseervable: any) => ({
      label: reseervable.name,
      value: reseervable._id,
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

  const formik = useFormik({
    initialValues,
    validationSchema: newReservationSchema,
    enableReinitialize: true,
    onSubmit: () => {
      if (reservation) {
        handleCreateReservation();
      } else {
        setShowPreview(true);
      }
    },
  });

  useEffect(() => {
    console.log("Work Period received:", workPeriod);
  }, [workPeriod]);

  const closeForm = () => {
    setOpensideBar(false);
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
        if (paymentMethod !== "Cash") {
          handlePayment(res?.reservation, Number(amount));
        }

        if (paymentMethod === "Cash") {
          updateReservationMutation.mutateAsync({
            id: res?.reservation?._id,
            status: RESERVATION_STATUS.CONFIRMED,
          });
        }
      });
    }
  };

  const handlePayment = (data: any, amount: number) => {
    setPaymentData({ data, amount });
    setShowConfirmModal(true);
    setPaymentInitiated(false);
    setPaymentUrl("");
  };

  const confirmPayment = () => {
    if (!paymentData) return;

    console.log("Payment data:", paymentData);

    payment.mutate(
      {
        amount: paymentData.amount,
        type: "RESERVATION",
        reservation_id: paymentData.data.reservable,
      },
      {
        onSuccess: (response) => {
          setShowConfirmModal(false);
          const authorizationUrl =
            response?.paymentInfo?.data?.authorization_url;
          if (authorizationUrl) {
            setPaymentUrl(authorizationUrl);
            setShowSuccessModal(true);
          } else {
            toast.success("Payment initiated successfully");
            updateReservationMutation.mutateAsync({
              id: paymentData.data.id,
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
              filterOption={filterOption}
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
                placeholder="e.g Table 1A"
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
                    placeholder="e.g 4"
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
                      placeholder="dd/mm/yy"
                      label="Check in date *"
                      variant="plain"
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
                      placeholder="00:00"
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
                      placeholder="dd/mm/yy"
                      label="Check out date *"
                      variant="plain"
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
                      placeholder="00:00"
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
              <Field name="third_party_contact.name">
                {({ field, meta }: FieldProps) => (
                  <PrimaryInput
                    placeholder="eg. John Doe"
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
                    placeholder="Enter Phone number "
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
                    placeholder="e.g Surprise arrangement for Guests etc"
                    label="Other Reservation Details(Instructions)"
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
                      placeholder="eg Mr"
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
                      placeholder="Rainbow Ezeudo"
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
                  placeholder="e.g Voter's Card"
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
                      placeholder="eg. 123456"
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
                        placeholder="Enter Phone number "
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
                        placeholder="jon@email.com"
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
          <h3 className="text-lg font-medium mb-4">Payment Failed</h3>
          <p className="text-gray-600 mb-4">
            There was an error processing your payment. Please try again.
          </p>
          <button onClick={closeModal} className="text-green hover:underline">
            Close
          </button>
        </div>
      </Modal>

      <PaymentConfirmationModal
        isOpen={showConfirmModal}
        onClose={() => setShowConfirmModal(false)}
        onConfirm={confirmPayment}
        amount={paymentData?.amount}
        loading={payment.isPending}
      />

      <SuccessfulPaymentModal
        isOpen={showSuccessModal}
        onClose={() => setShowSuccessModal(false)}
        paymentUrl={paymentUrl}
      />
    </>
  );
};

export default AddReservation;
