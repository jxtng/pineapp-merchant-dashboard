import { StaffQuerries } from '@/src/api/types';
import { PrimaryInput } from '@/src/components/inputs/input';
import useStaff from '@/src/hooks/dashboardQueries/staffQueries';
import { sidebarOptionAtom } from '@/src/store/uiAtoms';
import { newStaffSchema } from '@/src/utils/schemas';
import { Field, FieldProps, Form, FormikProvider, useFormik } from 'formik';
import { useAtom } from 'jotai';
import { useState } from 'react';
import Spinner from '../spinner';
const EditRoomDetails = ({
  data,
  handleClose,
}: {
  data?: Record<string, any> | null;
  handleClose: () => void;
}) => {
  const [opensideBar, setOpensideBar] = useAtom(sidebarOptionAtom);
  const [base64Image, setBase64Image] = useState<string | null>(null);
  const { createStaff, updateStaffDetails } = useStaff();
  const handleBase64Change = (base64String: string) => {
    setBase64Image(base64String);
  };

  const roles = [{ label: 'Admin' }, { label: 'Staff' }];

  const initialValues = {
    room_name: '',
    room_price: 0,
    room_size: '',
    guest_capacity: '',
    room_view: '',
    bed_configuration: '',
    Amneities: '',
  };
  const formik = useFormik({
    initialValues,
    validationSchema: newStaffSchema,
    enableReinitialize: true,
    onSubmit: (values) => {
      console.log({ values });
      // handleSubmit(values);
    },
  });

  const handleSubmit = async (
    values: StaffQuerries['createStaff']['payload']
  ) => {
    const newData = {
      ...values,
      role: values?.role?.toLocaleUpperCase(),
      image: base64Image as string,
      salary: Number(values.salary),
    };
    console.log({ newData });
    // Uncomment this part when you're done so that you can create new staff
    // createStaff.mutateAsync(newData);
  };

  const closeForm = () => {
    setOpensideBar(false);
  };

  if (updateStaffDetails.isSuccess) {
    closeForm();
  }

  return (
    <FormikProvider value={formik}>
      <Form className="flex flex-col gap-5 px-4">
        <div className="flex flex-col gap-5 px-4">
          <Field name="room_name">
            {({ field, meta }: FieldProps) => (
              <PrimaryInput
                placeholder="A1"
                label="Room Name"
                variant="plain"
                type="text"
                {...field}
                error={meta.touched && meta.error ? meta.error : ''}
              />
            )}
          </Field>
          <Field name="room_price">
            {({ field, meta }: FieldProps) => (
              <PrimaryInput
                placeholder="# 1"
                label="Room Price"
                variant="plain"
                type="number"
                {...field}
                error={meta.touched && meta.error ? meta.error : ''}
              />
            )}
          </Field>
          <Field name="room_size">
            {({ field, meta }: FieldProps) => (
              <PrimaryInput
                placeholder="23 "
                label="Room Size"
                variant="plain"
                {...field}
                error={meta.touched && meta.error ? meta.error : ''}
              />
            )}
          </Field>
          <Field name="guest_capacity">
            {({ field, meta }: FieldProps) => (
              <PrimaryInput
                placeholder="e.g 12"
                label="Guest Capacity"
                type="text"
                variant="plain"
                {...field}
                error={meta.touched && meta.error ? meta.error : ''}
              />
            )}
          </Field>
          <div className="pt-6 flex flex-col gap-5">
            <Field name="room_view">
              {({ field, meta }: FieldProps) => (
                <PrimaryInput
                  placeholder="overlooking the city"
                  label="Room View"
                  variant="plain"
                  {...field}
                  error={meta.touched && meta.error ? meta.error : ''}
                />
              )}
            </Field>

            <Field name="bed_configuration">
              {({ field, meta }: FieldProps) => (
                <PrimaryInput
                  placeholder="1 queen bed size"
                  label="Bed configuration"
                  variant="plain"
                  disabled
                  {...field}
                  error={meta.touched && meta.error ? meta.error : ''}
                />
              )}
            </Field>

            <Field name="Amneities">
              {({ field, meta }: FieldProps) => (
                <PrimaryInput
                  placeholder="eg. wifi, tv, mini fridge"
                  label="Customer's ID Number"
                  variant="plain"
                  {...field}
                  error={meta.touched && meta.error ? meta.error : ''}
                />
              )}
            </Field>
          </div>

          <div className="w-full items-end justify-end">
            <button
              className="bg-[#F17B3A] p-6 text-white font-normal rounded-[10px] text-base"
              type="submit"
              disabled={createStaff.isPending}
            >
              {'' ? <Spinner /> : 'save'}
            </button>
          </div>
        </div>
      </Form>
    </FormikProvider>
  );
};

export default EditRoomDetails;
