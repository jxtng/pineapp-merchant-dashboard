import { reservationCategorySchema } from '@/src/utils/schemas';
import { Field, FieldProps, Form, Formik } from 'formik';
import { PrimaryInput } from '../inputs/input';
import { useReservationMutations } from '@/src/hooks/dashboardQueries/reservationQueries';
import Spinner from '../spinner';
import { PrimaryButton } from '../button/button';
import { FaPen } from 'react-icons/fa';

export const ReservationCategoryCards = ({
  data,
  type,
  handleClose,
}: {
  data?: Record<string, any> | null;
  handleClose: () => void;
  type: 'table' | 'room';
}) => {
  const { createCategoryMutation } = useReservationMutations();
  const initialValues = {
    name: data?.name ?? '',
    columns: data?.columns ?? '',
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
                    error={meta.touched && meta.error ? meta.error : ''}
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
                    error={meta.touched && meta.error ? meta.error : ''}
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
                  className="bg-[#F17B3A] w-fit px-[50px] py-[20px] rounded-[10px] text-white text-[16px] font-[500] leading-[24px]"
                >
                  {createCategoryMutation.isPending ? (
                    <Spinner />
                  ) : data ? (
                    'Update'
                  ) : (
                    'Save'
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
}: {
  type: string;
  values: Record<string, any>;
  setShowPreview: (x: boolean) => void;
}) => (
  <div className="flex flex-col gap-5 px-4">
    <div className="flex justify-between items-center">
      <h3 className="text-xl inline-flex gap-2 items-center">
        {`${type.charAt(0).toUpperCase() + type.slice(1)} ${
          values.reserved_for_name
        }`}{' '}
        <FaPen />
      </h3>
      <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded">
        Pending
      </span>
    </div>
    <p>{values.customer_details.email_address}</p>
    <p>{values.customer_details.phone_number}</p>
    <p>{`Reserved For: ${values.third_party_contact.name}`}</p>
    <p>{`${values.checkin_date}, ${values.checkin_time}`}</p>

    <div className="grid grid-cols-2 gap-4">
      <div>
        <p className="font-semibold">Reserved Spot</p>
        <p>{values.reserved_for_name}</p>
      </div>
      <div>
        <p className="font-semibold">Check-in Date</p>
        <p>{values.checkin_date}</p>
      </div>
      <div>
        <p className="font-semibold">Duration</p>
        <p>{`${Math.round(
          (new Date(values.checkout_date).getTime() -
            new Date(values.checkin_date).getTime()) /
            (1000 * 60 * 60)
        )}hrs`}</p>
      </div>
      <div>
        <p className="font-semibold">Check-out Date</p>
        <p>{values.checkout_date}</p>
      </div>
    </div>

    <div className="mt-4">
      <p className="font-semibold">Sub Total</p>
      <p>₦11,800</p>
      <p className="font-semibold">Purchase Tax (5%)</p>
      <p>₦590</p>
      <p className="font-semibold text-xl mt-2">Total</p>
      <p className="text-xl">₦13,800</p>
    </div>

    <div className="flex justify-center items-center mt-4">
      <img
        src="/api/placeholder/48/48"
        alt="Fingerprint"
        className="w-12 h-12"
      />
    </div>
    <p className="text-center">Approve Order</p>

    <PrimaryButton onClick={() => setShowPreview(false)}>
      Make Payment
    </PrimaryButton>
  </div>
);
