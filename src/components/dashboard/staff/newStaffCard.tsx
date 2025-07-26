import { StaffQuerries } from "@/api/types";
import uploadImageIcon from "@/assets/dashboardIcons/uploadImageIcon.svg";
import { stIcons } from "@/assets/icons";
import ImageUploader from "@/components/imageUpload/imageUpload";
import { PrimaryInput } from "@/components/inputs/input";
import Select from "@/components/select/select";
import LegacySpinner from "@/components/spinner";
import useStaff from "@/hooks/dashboardQueries/staffQueries";
import { useDataQueries } from "@/hooks/useDataQueries";
import { sidebarOptionAtom } from "@/store/uiAtoms";
import { findDifferences, formatData } from "@/lib/utils";
import { newStaffSchema } from "@/lib/schemas";
import {
  Field,
  FieldArray,
  FieldProps,
  Form,
  FormikProvider,
  useFormik,
} from "formik";
import { useAtom } from "jotai";
import { isEmpty } from "lodash";
import { useEffect, useState } from "react";

const NewStaffCard = ({ data }: { data?: Record<string, any> }) => {
  const [opensideBar, setOpensideBar] = useAtom(sidebarOptionAtom);
  const [base64Image, setBase64Image] = useState<string | null>(null);
  const { createStaff, updateStaffDetails } = useStaff();
  const handleBase64Change = (base64String: string) => {
    setBase64Image(base64String);
  };
  const { bankList, bankDetails } = useDataQueries();
  const bankOptions =
    bankList?.banks?.map((bank: any) => ({
      label: bank.name,
      value: bank.code,
    })) || [];
  const roles = [
    { label: "Admin", value: "admin" },
    { label: "Staff", value: "staff" },
  ];

  const initialValues: StaffQuerries["createStaff"]["payload"] = {
    name: data?.staff?.name ?? "",
    phone_number: data?.staff?.phone_number ?? "",
    email: data?.staff?.email ?? "",
    salary: data?.staff?.salary.basic ?? "",
    details: data?.staff?.details ?? "",
    role: data?.staff?.role ?? "",
    shifts: data?.staff?.shifts ?? [{ day: "", start_time: "", end_time: "" }],
    address: data?.staff?.address ?? "",
    image: data?.staff?.image ?? "",
    image_key: data?.staff?.image_key ?? "",
    account_details: data?.staff?.account_details ?? {
      account_name: "",
      account_number: "",
      bank: {
        name: "",
        code: "",
      },
    },
  };

  const formik = useFormik({
    initialValues,
    validationSchema: newStaffSchema,
    onSubmit: (values) => {
      handleSubmit(values);
    },
  });

  const shiftDate = [
    { label: "Monday", value: "monday" },
    { label: "Tuesday", value: "tuesday" },
    { label: "Wednesday", value: "wednesday" },
    { label: "Thursday", value: "thursday" },
    { label: "Friday", value: "friday" },
    { label: "Saturday", value: "saturday" },
    { label: "Sunday", value: "sunday" },
  ];

  const handleSubmit = async (
    values: StaffQuerries["createStaff"]["payload"],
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
      createStaff.mutate(newData, {
        onSuccess: () => {
          setOpensideBar(false);
          formik.resetForm();
        },
      });
    }
  };

  const closeForm = () => {
    setOpensideBar(false);
  };

  if (updateStaffDetails.isSuccess) {
    closeForm();
  }
  useEffect(() => {
    if (
      formik.values.account_details &&
      formik.values.account_details?.account_number?.length === 10 &&
      formik.values.account_details?.bank?.code
    ) {
      const accountNumber = formik.values.account_details?.account_number;
      const bankCode = formik.values.account_details?.bank?.code;
      console.log({ accountNumber: accountNumber, bankCode: bankCode });

      bankDetails.mutate(
        {
          account_number: accountNumber,
          bank_code: bankCode,
        },
        {
          onSuccess: (response) => {
            const { data } = response;
            console.log({ data });
            if (data?.account?.accountName) {
              formik.setFieldValue(
                `account_details.account_name`,
                data.account.accountName,
              );
            }
          },
          onError: (error) => {
            console.error("API error:", error);
            formik.setFieldError(`account_details.account_name`, error.message);
          },
        },
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [formik.values.account_details]);

  const getFilteredShiftDate = (currentIndex: number) => {
    const selectedDays = formik.values
      .shifts!.map((shift) => shift.day)
      .filter((day, index) => day && index !== currentIndex);
    return shiftDate.filter((option) => !selectedDays.includes(option.label));
  };

  return (
    <FormikProvider value={formik}>
      <Form className="flex flex-col gap-5 px-4">
        <div className="flex flex-col gap-5 px-4 pb-8">
          <ImageUploader
            className="mb-4 h-[273px] w-[239px] rounded-lg"
            apiImage={data?.staff?.image ?? ""}
            defaultIcon={uploadImageIcon}
            onBase64Change={handleBase64Change}
          />
          <Field name="name">
            {({ meta }: FieldProps) => (
              <PrimaryInput
                name="name"
                placeholder="e.g. John Doe"
                label="Full Name"
                variant="plain"
                value={formik.values.name}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={meta.touched && meta.error ? meta.error : ""}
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
                  value={field.value}
                  onSelect={(val) => formik.setFieldValue(`role`, val.value)}
                  error={meta.touched && meta.error ? meta.error : ""}
                />
              );
            }}
          </Field>

          <Field name="phone_number">
            {({ meta }: FieldProps) => (
              <PrimaryInput
                name="phone_number"
                placeholder="e.g. 0801 234 5678"
                label="Staff Phone Number"
                variant="plain"
                value={formik.values.phone_number}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={meta.touched && meta.error ? meta.error : ""}
              />
            )}
          </Field>

          <Field name="email">
            {({ meta }: FieldProps) => (
              <PrimaryInput
                name="email"
                placeholder="e.g. hello@gmail.com"
                label="Staff Email Address"
                variant="plain"
                value={formik.values.email}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={meta.touched && meta.error ? meta.error : ""}
              />
            )}
          </Field>

          <Field name="salary">
            {({ meta }: FieldProps) => (
              <PrimaryInput
                name="salary"
                placeholder="e.g. ₦500 000"
                label="Salary Expectation"
                suffix="NGN"
                variant="plain"
                value={formik.values.salary}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={meta.touched && meta.error ? meta.error : ""}
              />
            )}
          </Field>

          <Field name="account_details.account_number">
            {({ field, meta }: FieldProps) => (
              <PrimaryInput
                placeholder="e.g. 1234567890"
                label="Account Number"
                variant="plain"
                {...field}
                error={meta.touched && meta.error ? meta.error : ""}
              />
            )}
          </Field>

          <div>
            <Select
              onSelect={(option: { label: string; value: string }) => {
                formik.setFieldValue(`account_details.bank.name`, option.label);
                formik.setFieldValue(`account_details.bank.code`, option.value);
              }}
              name="account_details.bank"
              searchPlaceholder="Search Bank"
              label="Select Bank"
              placeholder="e.g. GTBank"
              options={bankOptions || []}
              searchable={true}
            />
          </div>

          <Field name="account_details.account_name">
            {({ field, meta }: FieldProps) => (
              <PrimaryInput
                placeholder="e.g. John Doe"
                label="Account Name"
                variant="plain"
                disabled
                isLoading={bankDetails?.isPending}
                {...field}
                error={meta.touched && meta.error ? meta.error : ""}
              />
            )}
          </Field>

          <div>
            <FieldArray name="shifts">
              {({ insert, remove, push }) => (
                <div className="space-y-5">
                  {formik.values.shifts!.map((shift, index) => (
                    <div key={index} className="grid grid-cols-1 gap-5">
                      <div className="flex items-center gap-5">
                        <Field name={`shifts.${index}.day`}>
                          {({ field, meta }: FieldProps) => {
                            return (
                              <Select
                                options={getFilteredShiftDate(index)}
                                name={`shifts.${index}.day`}
                                placeholder="e.g Monday"
                                label="Shift Start Day"
                                value={field.value}
                                onSelect={(val) =>
                                  formik.setFieldValue(
                                    `shifts.${index}.day`,
                                    val.value,
                                  )
                                }
                                error={
                                  meta.touched && meta.error ? meta.error : ""
                                }
                              />
                            );
                          }}
                        </Field>

                        {/* <Field name={`shifts.${index}.day`}>
                          {({ field, meta }: FieldProps) => {
                            return (
                              <Select
                                options={getFilteredShiftDate(index)}
                                name={`shifts.${index}.day`}
                                placeholder="e.g Sunday"
                                label="Shift End Day"
                                
                                value={field.value}
                                onSelect={(val: { label: string }) =>
                                  formik.setFieldValue(
                                    `shifts.${index}.day`,
                                    val.label
                                  )
                                }
                                error={
                                  meta.touched && meta.error ? meta.error : ""
                                }
                              />
                            );
                          }}
                        </Field> */}
                      </div>

                      <div className="flex items-center gap-5">
                        <div className="flex-1">
                          <Field name={`shifts.${index}.start_time`}>
                            {({ field, meta }: FieldProps) => (
                              <PrimaryInput
                                type="time"
                                placeholder="00:00"
                                label="Shift Start Time"
                                suffix={stIcons["clockIcon"]()}
                                variant="plain"
                                {...field}
                                error={
                                  meta.touched && meta.error ? meta.error : ""
                                }
                              />
                            )}
                          </Field>
                        </div>

                        <div className="flex-1">
                          <Field name={`shifts.${index}.end_time`}>
                            {({ field, meta }: FieldProps) => (
                              <PrimaryInput
                                type="time"
                                placeholder="00:00"
                                label="Shift End Time"
                                suffix={stIcons["clockIcon"]()}
                                variant="plain"
                                {...field}
                                error={
                                  meta.touched && meta.error ? meta.error : ""
                                }
                              />
                            )}
                          </Field>
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-5">
                        {formik.values.shifts!.length > 1 && (
                          <button
                            type="button"
                            onClick={() => remove(index)}
                            className="text-red-500"
                          >
                            Remove Shift
                          </button>
                        )}

                        {index === formik.values.shifts!.length - 1 && (
                          <>
                            <button
                              type="button"
                              onClick={() =>
                                push({
                                  day: "",
                                  start_time: "",
                                  end_time: "",
                                })
                              }
                              className="rounded bg-blue-500 px-4 py-2 text-primary"
                            >
                              Add Another Shift
                            </button>
                            {typeof formik.errors.shifts === "string" ? (
                              <small className="text-red-400">
                                {formik.errors.shifts}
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
                placeholder="e.g. 123, John Doe Street"
                label="Home Address"
                variant="plain"
                {...field}
                error={meta.touched && meta.error ? meta.error : ""}
              />
            )}
          </Field>

          <Field name="details">
            {({ field, meta }: FieldProps) => (
              <PrimaryInput
                {...field}
                type="textarea"
                placeholder="Additional Details"
                label="Additional Details"
                variant="plain"
                error={meta.touched && meta.error ? meta.error : ""}
              />
            )}
          </Field>

          <div className="mt-[20px] flex items-center justify-end gap-4">
            <button
              type="button"
              disabled={createStaff.isPending || updateStaffDetails?.isPending}
              onClick={() => {
                setOpensideBar(!opensideBar);
                formik.resetForm();
              }}
              className="font-medium text-neutral-800 underline underline-offset-2 hover:no-underline"
            >
              <span className="underline">Cancel</span>
            </button>

            <button
              type="submit"
              disabled={
                createStaff.isPending ||
                updateStaffDetails?.isPending ||
                (data && isEmpty(findDifferences(formik.values, initialValues)))
              }
              className="w-fit rounded-[10px] bg-primary px-12 py-4 text-base font-medium text-white transition-all duration-300 hover:bg-primary"
            >
              {createStaff.isPending || updateStaffDetails?.isPending ? (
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
    </FormikProvider>
  );
};

export default NewStaffCard;
