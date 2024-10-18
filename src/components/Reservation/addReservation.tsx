import { useEffect, useState } from 'react';
import { PrimaryInput } from '@/src/components/inputs/input';
import Select from '@/src/components/select/select';
import { sidebarOptionAtom } from '@/src/store/uiAtoms';
import { Field, FieldProps, Form, FormikProvider, useFormik } from 'formik';
import { useSetAtom } from 'jotai';
import { PrimaryButton } from '../button/button';
import { ReservationPreview } from './reservationCards';
import {
  useGetReservables,
  useReservationMutations,
} from '@/src/hooks/dashboardQueries/reservationQueries';
import useDebounce from '@/src/hooks/useDebounce';
import { newReservationSchema } from '@/src/utils/schemas';
import TimeInput from '../inputs/timeInput';
import { RESERVATION_STATUS } from '@/src/utils/constants';

const AddReservation = ({
  type,
  filterOption,
  workPeriod,
}: {
  type: 'table' | 'room';
  filterOption: any;
  workPeriod: {
    open_time: string;
    close_time: string;
  };
}) => {
  const setOpensideBar = useSetAtom(sidebarOptionAtom);
  const [inputValue, setInputValue] = useState('');
  const debouncedInputValue = useDebounce(inputValue, 700);
  const [showPreview, setShowPreview] = useState(false);
  const [amountToPay, setAmountTopay] = useState(0);
  const { data, isLoading } = useGetReservables(1, {
    type,
    query: debouncedInputValue,
  });

  const { createReservationMutation, updateReservationMutation } =
    useReservationMutations();
  const options =
    data?.reservables?.map((reseervable: any) => ({
      label: reseervable.name,
      value: reseervable._id,
    })) || [];

  const initialValues = {
    reserved_for: type,
    reserved_for_name: '',
    reservable: '',
    checkin_date: '',
    checkin_time: '',
    checkout_date: '',
    checkout_time: '',
    status: 'pending',
    expected_number_of_guests: '',
    third_party_contact: {
      name: '',
      phone_number: '',
    },
    customer_details: {
      title: '',
      full_name: '',
      id_type: '',
      id_number: '',
      phone_number: '',
      email_address: '',
    },
    other_details: '',
  };

  const formik = useFormik({
    initialValues,
    validationSchema: newReservationSchema,
    onSubmit: () => {
      setShowPreview(true);
    },
  });

  const closeForm = () => {
    setOpensideBar(false);
  };
  const handleCreateReservation = (paymentMethod: string, amount: number) => {
    console.log({ amount });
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
    createReservationMutation.mutateAsync(newData).then((res: any) => {
      if (paymentMethod !== 'Cash') {
        payWithMonnify(res?.reservation, Number(amount));
      }

      if (paymentMethod === 'Cash') {
        updateReservationMutation.mutateAsync({
          id: res?.reservation?.id,
          status: RESERVATION_STATUS.CONFIRMED,
        });
      }
    });
  };
  useEffect(() => {
    const loadMonnifySDK = () => {
      const script = document.createElement('script');
      script.src = 'https://sdk.monnify.com/plugin/monnify.js';
      script.async = true;
      script.onload = () => {
        console.log('Monnify SDK loaded');
      };
      document.body.appendChild(script);
    };

    // Call the function to load the script
    loadMonnifySDK();
  }, []);

  const payWithMonnify = (data: any, amount: number) => {
    if (window.MonnifySDK) {
      window.MonnifySDK.initialize({
        amount: amount ?? 1000,
        currency: 'NGN',
        reference: data._id,
        customerFullName: formik.values.customer_details.full_name,
        customerEmail: formik.values.customer_details.email_address,
        apiKey: 'MK_TEST_7WYUDA06P0',
        contractCode: '4935116289',
        paymentDescription: `Reservation for ${type} - ${formik.values.reserved_for_name} on ${formik.values.checkin_date}  ${amount}`,
        metadata: {
          reference: data?._id,
          reservation_id: data?._id,
          merchant_id: data?.merchant,
          customer_details: JSON.stringify(data.customer_details),
          payment_description: `Reservation for ${type} - ${formik.values.reserved_for_name} on ${formik.values.checkin_date}  ${amount}`,
        },
        onLoadStart: () => {
          console.log('loading has started');
        },
        onLoadComplete: () => {
          console.log('SDK is UP');
        },
        onComplete: (response: any) => {
          // Handle transaction completion
          console.log('Transaction complete:', response);
          if (response.status === 'SUCCESS') {
            updateReservationMutation.mutateAsync({
              id: data?._id,
              status: RESERVATION_STATUS.CONFIRMED,
            });
          }
        },
        onClose: (data: any) => {
          // Handle modal close
          console.log('Payment modal closed:', data);
        },
      });
    } else {
      console.error('Monnify SDK not loaded');
    }
  };
  if (updateReservationMutation?.isSuccess) {
    closeForm();
  }
  return (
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
              label={type === 'table' ? 'Select Table' : 'Select Room'}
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
                  label="Expected Number of Guest"
                  variant="plain"
                  type="number"
                  {...field}
                  error={meta.touched && meta.error ? meta.error : ''}
                />
              )}
            </Field>
            <div className="grid grid-cols-2 gap-5">
              <Field name={`checkin_date`}>
                {({ field, meta }: FieldProps) => (
                  <PrimaryInput
                    type="date"
                    placeholder="dd/mm/yy"
                    label="Check in date"
                    variant="plain"
                    {...field}
                    error={meta.touched && meta.error ? meta.error : ''}
                  />
                )}
              </Field>
              <Field name={`checkin_time`}>
                {({ field, meta }: FieldProps) => (
                  <TimeInput
                    minTime={workPeriod?.open_time}
                    maxTime={workPeriod?.close_time}
                    label="Check in Time"
                    placeholder="00:00"
                    name="checkin_time"
                    value={field.value}
                    onChange={(val: string) =>
                      formik.setFieldValue(`checkin_time`, val)
                    }
                    error={meta.touched && meta.error ? meta.error : ''}
                  />
                )}
              </Field>
              <Field name={`checkout_date`}>
                {({ field, meta }: FieldProps) => (
                  <PrimaryInput
                    type="date"
                    placeholder="dd/mm/yy"
                    label="Check out date"
                    variant="plain"
                    {...field}
                    error={meta.touched && meta.error ? meta.error : ''}
                  />
                )}
              </Field>
              <Field name={`checkout_time`}>
                {({ field, meta }: FieldProps) => (
                  <TimeInput
                    minTime={workPeriod?.open_time}
                    maxTime={workPeriod?.close_time}
                    label="Check Out Time"
                    placeholder="00:00"
                    name="checkout_time"
                    value={field.value}
                    onChange={(val: string) =>
                      formik.setFieldValue(`checkout_time`, val)
                    }
                    error={meta.touched && meta.error ? meta.error : ''}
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
                  error={meta.touched && meta.error ? meta.error : ''}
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
                  error={meta.touched && meta.error ? meta.error : ''}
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
                  error={meta.touched && meta.error ? meta.error : ''}
                />
              )}
            </Field>
            <div className="pt-6 flex flex-col gap-5">
              <h2>Customer's Details</h2>
              <Field name="customer_details.title">
                {({ field, meta }: FieldProps) => (
                  <PrimaryInput
                    placeholder="eg Mr"
                    label="Title"
                    variant="plain"
                    {...field}
                    error={meta.touched && meta.error ? meta.error : ''}
                  />
                )}
              </Field>
              <Field name="customer_details.full_name">
                {({ field, meta }: FieldProps) => (
                  <PrimaryInput
                    placeholder="Rainbow Ezeudo"
                    label="Full Name"
                    variant="plain"
                    {...field}
                    error={meta.touched && meta.error ? meta.error : ''}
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
                label="Customer's ID"
                placeholder="e.g Voter's Card"
                options={[
                  { label: "Voter's Card", value: 'other' },
                  { label: "Driver's License", value: 'driver_license' },
                  { label: 'National ID', value: 'national_id' },
                  { label: 'Passport', value: 'passport' },
                ]}
                onBlur={formik.handleBlur}
              />
              <Field name="customer_details.id_number">
                {({ field, meta }: FieldProps) => (
                  <PrimaryInput
                    placeholder="eg. 123456"
                    label="Customer's ID Number"
                    variant="plain"
                    {...field}
                    error={meta.touched && meta.error ? meta.error : ''}
                  />
                )}
              </Field>
              <div className="grid grid-cols-2 gap-2">
                <Field name="customer_details.phone_number">
                  {({ field, meta }: FieldProps) => (
                    <PrimaryInput
                      placeholder="Enter Phone number "
                      label="Phone Number"
                      variant="plain"
                      {...field}
                      error={meta.touched && meta.error ? meta.error : ''}
                    />
                  )}
                </Field>
                <Field name="customer_details.email_address">
                  {({ field, meta }: FieldProps) => (
                    <PrimaryInput
                      placeholder="jon@email.com"
                      label="Email Address"
                      variant="plain"
                      {...field}
                      error={meta.touched && meta.error ? meta.error : ''}
                    />
                  )}
                </Field>
              </div>
            </div>
            <PrimaryButton type="submit">Preview Reservation</PrimaryButton>
          </Form>
        </FormikProvider>
      )}
    </div>
  );
};

export default AddReservation;
