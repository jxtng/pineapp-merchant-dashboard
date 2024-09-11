import { StaffQuerries } from '@/src/api/types';
import uploadImageIcon from '@/src/assets/dashboardIcons/uploadImageIcon.svg';
import { stIcons } from '@/src/assets/icons';
import { PrimaryInput } from '@/src/components/inputs/input';
import { sidebarOptionAtom } from '@/src/store/uiAtoms';
import { Field, FieldArray, FieldProps, Form, Formik } from 'formik';
import { useAtom } from 'jotai';
import { useState } from 'react';
import ImageUploader from '@/src/components/imageUpload/imageUpload';
import Select from '@/src/components/select/select';
import { newStaffSchema } from '@/src/utils/schemas';
import useStaff from '@/src/hooks/dashboardQueries/staffQueries';
import Spinner from '@/src/components/spinner';
import { findDifferences, formatData } from '@/src/utils/function';
import { isEmpty } from 'lodash';
const NewStaffCard = ({ data }: { data?: Record<string, any> }) => {
  const [opensideBar, setOpensideBar] = useAtom(sidebarOptionAtom);
  const [base64Image, setBase64Image] = useState<string | null>(null);
  const { createStaff, updateStaffDetails } = useStaff();
  const handleBase64Change = (base64String: string) => {
    setBase64Image(base64String);
  };

  const roles = [{ label: 'Admin' }, { label: 'Staff' }];

  const initialValues: StaffQuerries['createStaff']['payload'] = {
    name: data?.staff?.user?.name ?? '',
    phone_number: data?.staff?.user?.phone_number ?? '',
    email: data?.staff?.user?.email ?? '',
    salary: data?.staff?.salary ?? 0,
    details: data?.staff?.details ?? '',
    role: data?.staff?.role ?? '',
    shifts: data?.staff?.shifts ?? [{ day: '', start_time: '', end_time: '' }],
    address: data?.staff?.user?.address ?? '',
    image: data?.staff?.user?.image ?? '',
  };

  const shiftDate = [
    { label: 'Monday' },
    { label: 'Tuesday' },
    { label: 'Wednesday' },
    { label: 'Thursday' },
    { label: 'Friday' },
    { label: 'Saturday' },
    { label: 'Sunday' },
  ];

  const handleSubmit = async (
    values: StaffQuerries['createStaff']['payload']
  ) => {
    if (data) {
      const updatePayload = formatData(findDifferences(values, initialValues));
      updateStaffDetails.mutateAsync({
        staff_id: data?.staff?._id,
        ...updatePayload,
      });
    } else {
      const newData = {
        ...values,
        role: values?.role?.toLocaleUpperCase(),
        image: base64Image as string,
        salary: Number(values.salary),
      };

      createStaff.mutateAsync(newData);
    }
  };

  const closeForm = () => {
    setOpensideBar(false);
  };

  if (updateStaffDetails.isSuccess) {
    closeForm();
  }

  return (
    <Formik
      initialValues={initialValues}
      onSubmit={handleSubmit}
      validationSchema={newStaffSchema}
      enableReinitialize={true}
    >
      {({
        values,
        handleChange,
        handleBlur,
        setFieldValue,
        errors,
        resetForm,
      }) => {
        const getFilteredShiftDate = (currentIndex: number) => {
          const selectedDays = values
            .shifts!.map((shift) => shift.day)
            .filter((day, index) => day && index !== currentIndex);
          return shiftDate.filter(
            (option) => !selectedDays.includes(option.label)
          );
        };

        if (createStaff.isSuccess) {
          closeForm();
        }

        return (
          <Form className="flex flex-col gap-5 px-4">
            <div className="flex flex-col gap-5 px-4">
              <ImageUploader
                className="mb-4 w-[239px] rounded-lg h-[273px]"
                apiImage={data?.staff?.user?.image ?? ''}
                defaultIcon={uploadImageIcon}
                onBase64Change={handleBase64Change}
              />
              <Field name="name">
                {({ meta }: FieldProps) => (
                  <PrimaryInput
                    name="name"
                    placeholder="Full name"
                    label="Full Name"
                    variant="plain"
                    value={values.name}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={meta.touched && meta.error ? meta.error : ''}
                  />
                )}
              </Field>
              <Field name="phone_number">
                {({ meta }: FieldProps) => (
                  <PrimaryInput
                    name="phone_number"
                    placeholder="Enter Phone number "
                    label="Phone Number"
                    variant="plain"
                    value={values.phone_number}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={meta.touched && meta.error ? meta.error : ''}
                  />
                )}
              </Field>
              <Field name="email">
                {({ meta }: FieldProps) => (
                  <PrimaryInput
                    name="email"
                    placeholder="@email.com"
                    label="Email Address"
                    variant="plain"
                    value={values.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={meta.touched && meta.error ? meta.error : ''}
                  />
                )}
              </Field>
              <Field name="salary">
                {({ meta }: FieldProps) => (
                  <PrimaryInput
                    name="salary"
                    placeholder="salary"
                    label="Salary"
                    suffix="NGN"
                    variant="plain"
                    value={values.salary}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={meta.touched && meta.error ? meta.error : ''}
                  />
                )}
              </Field>
              <div>
                <FieldArray name="shifts">
                  {({ insert, remove, push }) => (
                    <div>
                      {values.shifts!.map((shift, index) => (
                        <div key={index} className="grid grid-cols-1 gap-5">
                          <Field name={`shifts.${index}.day`}>
                            {({ field, meta }: FieldProps) => {
                              return (
                                <Select
                                  options={getFilteredShiftDate(index)}
                                  name={`shifts.${index}.day`}
                                  placeholder="e.g Monday"
                                  label="Shift Day"
                                  variant="plain"
                                  value={field.value}
                                  onSelect={(val: { label: string }) =>
                                    setFieldValue(
                                      `shifts.${index}.day`,
                                      val.label
                                    )
                                  }
                                  error={
                                    meta.touched && meta.error ? meta.error : ''
                                  }
                                />
                              );
                            }}
                          </Field>

                          <div className="grid grid-cols-2 gap-5">
                            <Field name={`shifts.${index}.start_time`}>
                              {({ field, meta }: FieldProps) => (
                                <PrimaryInput
                                  type="time"
                                  placeholder="00:00"
                                  label="Shift Start Timing"
                                  suffix={stIcons['clockIcon']()}
                                  variant="plain"
                                  {...field}
                                  error={
                                    meta.touched && meta.error ? meta.error : ''
                                  }
                                />
                              )}
                            </Field>
                            <Field name={`shifts.${index}.end_time`}>
                              {({ field, meta }: FieldProps) => (
                                <PrimaryInput
                                  type="time"
                                  placeholder="00:00"
                                  label="Shift End Timing"
                                  suffix={stIcons['clockIcon']()}
                                  variant="plain"
                                  {...field}
                                  error={
                                    meta.touched && meta.error ? meta.error : ''
                                  }
                                />
                              )}
                            </Field>
                            {values.shifts!.length > 1 && (
                              <button
                                type="button"
                                onClick={() => remove(index)}
                                className="text-red-500"
                              >
                                Remove Shift
                              </button>
                            )}
                            {index === values.shifts!.length - 1 && (
                              <>
                                {' '}
                                <button
                                  type="button"
                                  onClick={() =>
                                    push({
                                      day: '',
                                      start_time: '',
                                      end_time: '',
                                    })
                                  }
                                  className="bg-blue-500 text-green py-2 px-4 rounded"
                                >
                                  Add Shift
                                </button>
                                {typeof errors.shifts === 'string' ? (
                                  <small className="text-red-400">
                                    {errors.shifts}
                                  </small>
                                ) : null}
                              </>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </FieldArray>
              </div>
              <Field name="address">
                {({ field, meta }: FieldProps) => (
                  <PrimaryInput
                    placeholder="Home Address"
                    label="Home Address"
                    variant="plain"
                    {...field}
                    error={meta.touched && meta.error ? meta.error : ''}
                  />
                )}
              </Field>
              <Field name="role">
                {({ field, meta }: FieldProps) => {
                  return (
                    <Select
                      options={roles}
                      name="role"
                      placeholder="e.g Staff"
                      label="Role"
                      variant="plain"
                      value={field.value}
                      onSelect={(val: { label: string }) =>
                        setFieldValue(`role`, val.label)
                      }
                      error={meta.touched && meta.error ? meta.error : ''}
                    />
                  );
                }}
              </Field>
              <Field name="details">
                {({ field, meta }: FieldProps) => (
                  <PrimaryInput
                    {...field}
                    type="textarea"
                    placeholder="Additional Details"
                    label="Additional Details"
                    variant="plain"
                    error={meta.touched && meta.error ? meta.error : ''}
                  />
                )}
              </Field>
              <div className="flex justify-end items-center gap-4 mt-[20px]">
                <button
                  type="button"
                  disabled={
                    createStaff.isPending || updateStaffDetails?.isPending
                  }
                  onClick={() => {
                    setOpensideBar(!opensideBar);
                    resetForm();
                  }}
                  className="text-black font-medium"
                >
                  <span className="underline">Cancel</span>
                </button>
                <button
                  type="submit"
                  disabled={
                    createStaff.isPending ||
                    updateStaffDetails?.isPending ||
                    (data && isEmpty(findDifferences(values, initialValues)))
                  }
                  className="bg-[#F17B3A] w-fit px-[3.125rem] py-[1.25rem] rounded-[0.625rem] text-white text-base font-medium"
                >
                  {createStaff.isPending || updateStaffDetails?.isPending ? (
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

export default NewStaffCard;
