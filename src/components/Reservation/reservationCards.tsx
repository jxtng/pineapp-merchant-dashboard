import { reservationCategorySchema } from '@/src/utils/schemas';
import { Field, FieldProps, Form, Formik } from 'formik';
import { PrimaryInput } from '../inputs/input';
import { useReservationMutations } from '@/src/hooks/dashboardQueries/reservationQueries';
import Spinner from '../spinner';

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
