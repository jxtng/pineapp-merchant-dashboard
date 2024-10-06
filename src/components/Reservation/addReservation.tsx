import { useState } from 'react';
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

const AddReservation = ({
  type,
  filterOption,
}: {
  type: 'table' | 'room';
  filterOption: any;
}) => {
  const setOpensideBar = useSetAtom(sidebarOptionAtom);
  const [inputValue, setInputValue] = useState('');
  const debouncedInputValue = useDebounce(inputValue, 700);
  const [showPreview, setShowPreview] = useState(false);
  const { data } = useGetReservables(1, { type, query: debouncedInputValue });

  const { createReservationMutation } = useReservationMutations();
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
    expected_number_of_guests: null,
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
  const handleCreateReservation = (paymentMethod: string) => {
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
    createReservationMutation.mutateAsync(newData);
  };
  if (createReservationMutation.isSuccess) {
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
            isLoading={createReservationMutation.isPending}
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
                  <PrimaryInput
                    type="time"
                    placeholder="00:00"
                    label="Check in Time"
                    variant="plain"
                    {...field}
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
                  <PrimaryInput
                    type="time"
                    placeholder="00:00"
                    label="Check out Time"
                    variant="plain"
                    {...field}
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
                    option.label
                  );
                }}
                value={formik.values.customer_details.id_type}
                variant="coloured"
                type="text"
                name={`customer_details.id_type`}
                label="Customer's ID"
                placeholder="e.g Voter's Card"
                options={[
                  { label: "Voter's Card", value: 'voter' },
                  { label: "Driver's License", value: 'driver' },
                  { label: 'National ID', value: 'national' },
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
