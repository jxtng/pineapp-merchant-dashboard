import { StaffQuerries } from "@/src/api/types";
import { PrimaryInput } from "@/src/components/inputs/input";
import Select from "@/src/components/select/select";
import Spinner from "@/src/components/spinner";
import useStaff from "@/src/hooks/dashboardQueries/staffQueries";
import { useDataQueries } from "@/src/hooks/useDataQueries";
import { sidebarOptionAtom } from "@/src/store/uiAtoms";
import { newStaffSchema } from "@/src/utils/schemas";
import { Field, FieldProps, Form, FormikProvider, useFormik } from "formik";
import { useAtom } from "jotai";
import { useState } from "react";
import { PrimaryButton } from "../button/button";
const AddReservation = ({ type }: { type: "table" | "room" }) => {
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
  const roles = [{ label: "Admin" }, { label: "Staff" }];

  const initialValues = {
    reserved_for: type,
    reserved_for_name: "",
    reservable: "",
    start_time: "",
    end_time: "",
    status: "pending",
    expected_number_of_guests: null,
    third_party_contact: {
      name: "",
      phone_number: "",
    },
    customer_details: {
      title: "",
      full_name: "",
      id_type: "",
      id_number: "",
      phone_number: "",
      email_address: "",
    },
    other_details: "",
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
    values: StaffQuerries["createStaff"]["payload"]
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
          <div>
            {" "}
            <Select
              onSelect={(option: { label: string; value: string }) => {
                formik.setFieldValue(`reserved_for_name`, option.label);
              }}
              variant="coloured"
              type="text"
              name={`reserved_for_name`}
              label={type === "table" ? "Select Table" : "Select Room"}
              placeholder="e.g Table 1A"
              options={bankOptions || []}
              onBlur={formik.handleBlur}
              searchable={true}
            />
          </div>
          <Field name="expected_number_of_guests">
            {({ field, meta }: FieldProps) => (
              <PrimaryInput
                placeholder="e.g 4"
                label="Expected Number of Guest"
                variant="plain"
                type="number"
                {...field}
                error={meta.touched && meta.error ? meta.error : ""}
              />
            )}
          </Field>
          <div className="grid grid-cols-2 gap-5">
            <Field name={`chechin_date`}>
              {({ field, meta }: FieldProps) => (
                <PrimaryInput
                  type="date"
                  placeholder="dd-mm-yy"
                  label="Check in date"
                  variant="plain"
                  {...field}
                  error={meta.touched && meta.error ? meta.error : ""}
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
                  error={meta.touched && meta.error ? meta.error : ""}
                />
              )}
            </Field>
            <Field name={`chechout_date`}>
              {({ field, meta }: FieldProps) => (
                <PrimaryInput
                  type="date"
                  placeholder="dd-mm-yy"
                  label="Check out date"
                  variant="plain"
                  {...field}
                  error={meta.touched && meta.error ? meta.error : ""}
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
                error={meta.touched && meta.error ? meta.error : ""}
              />
            )}
          </Field>
          <div className="pt-6 flex flex-col gap-5">
            <h2>Customer&apos;s Details</h2>
            <Field name="customer_details.title">
              {({ field, meta }: FieldProps) => (
                <PrimaryInput
                  placeholder="eg Mr"
                  label="Title"
                  variant="plain"
                  {...field}
                  error={meta.touched && meta.error ? meta.error : ""}
                />
              )}
            </Field>

            <Field name="customer_details.full_name">
              {({ field, meta }: FieldProps) => (
                <PrimaryInput
                  placeholder="Rainbow Ezeudo"
                  label="Full Name"
                  variant="plain"
                  disabled
                  {...field}
                  error={meta.touched && meta.error ? meta.error : ""}
                />
              )}
            </Field>

            <div>
              <Select
                onSelect={(option: { label: string; value: string }) => {
                  formik.setFieldValue(
                    `customer_details.id_type`,
                    option.label
                  );
                }}
                variant="coloured"
                type="text"
                name={`customer_details.id_type`}
                label="Customer's ID"
                placeholder="e.g Voter's Card"
                options={bankOptions || []}
                onBlur={formik.handleBlur}
                searchable={true}
              />
            </div>
            <Field name="customer_details.id_number">
              {({ field, meta }: FieldProps) => (
                <PrimaryInput
                  placeholder="eg. 123456"
                  label="Customer's ID Number"
                  variant="plain"
                  {...field}
                  error={meta.touched && meta.error ? meta.error : ""}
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
                    error={meta.touched && meta.error ? meta.error : ""}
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
                    error={meta.touched && meta.error ? meta.error : ""}
                  />
                )}
              </Field>
            </div>
          </div>

          <PrimaryButton type="submit" disabled={createStaff.isPending}>
            {createStaff.isPending ? <Spinner /> : "Preview Reservation"}
          </PrimaryButton>
        </div>
      </Form>
    </FormikProvider>
  );
};

export default AddReservation;
