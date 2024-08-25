import { StaffQuerries } from "@/src/api/types";
import uploadImageIcon from "@/src/assets/dashboardIcons/uploadImageIcon.svg";
import { stIcons } from "@/src/assets/icons";
import { PrimaryInput } from "@/src/components/inputs/input";
import { sidebarOptionAtom } from "@/src/store/uiAtoms";
import { Field, FieldArray, FieldProps, Form, Formik } from "formik";
import { useAtom } from "jotai";
import { useState } from "react";
import ImageUploader from "../../imageUpload/imageUpload";
import Select from "../../select/select";

const NewStaffCard = () => {
  const [opensideBar, setOpensideBar] = useAtom(sidebarOptionAtom);
  const [base64Image, setBase64Image] = useState<string | null>(null);
  const handleBase64Change = (base64String: string) => {
    setBase64Image(base64String);
  };

  const initialValues: StaffQuerries["createStaff"]["payload"] = {
    name: "",
    phone_number: "",
    email: "",
    salary: 0,
    details: "",
    role: "",
    shift: [{ day: "", start_time: "", close_time: "" }],
    address: "",
    image: "",
  };

  const shiftDate = [
    { label: "Monday" },
    { label: "Tuesday" },
    { label: "Wednesday" },
    { label: "Thursday" },
    { label: "Friday" },
    { label: "Saturday" },
    { label: "Sunday" },
  ];

  const handleSubmit = async (
    values: StaffQuerries["createStaff"]["payload"]
  ) => {
    // Handle form submission
    console.log("Form Submitted:", values);
  };

  return (
    <Formik initialValues={initialValues} onSubmit={handleSubmit}>
      {({ values, handleChange, handleBlur }) => {
        const getFilteredShiftDate = (currentIndex: number) => {
          const selectedDays = values.shift
            .map((shift) => shift.day)
            .filter((day, index) => day && index !== currentIndex);
          return shiftDate.filter(
            (option) => !selectedDays.includes(option.label)
          );
        };

        return (
          <Form className="flex flex-col gap-5 px-4">
            <div className="flex flex-col gap-5 px-4">
              <ImageUploader
                className="mb-4 w-[239px] rounded-lg h-[273px]"
                apiImage=""
                defaultIcon={uploadImageIcon}
                onBase64Change={handleBase64Change}
              />

              <Field name="name">
                {({ field }: FieldProps) => (
                  <PrimaryInput
                    name="name"
                    placeholder="Full name"
                    label="Full Name"
                    variant="plain"
                    value={values.name}
                    onChange={handleChange}
                    onBlur={handleBlur}
                  />
                )}
              </Field>

              <Field name="phone_number">
                {({ field }: FieldProps) => (
                  <PrimaryInput
                    name="phone_number"
                    placeholder="Enter Phone number "
                    label="Phone Number"
                    variant="plain"
                    value={values.phone_number}
                    onChange={handleChange}
                    onBlur={handleBlur}
                  />
                )}
              </Field>

              <Field name="email">
                {({ field }: FieldProps) => (
                  <PrimaryInput
                    name="email"
                    placeholder="@email.com"
                    label="Email Address"
                    variant="plain"
                    value={values.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                  />
                )}
              </Field>

              <Field name="salary">
                {({ field }: FieldProps) => (
                  <PrimaryInput
                    name="salary"
                    placeholder="salary"
                    label="Salary"
                    suffix="NGN"
                    variant="plain"
                    value={values.salary}
                    onChange={handleChange}
                    onBlur={handleBlur}
                  />
                )}
              </Field>

              <FieldArray name="shift">
                {({ insert, remove, push }) => (
                  <div>
                    {values.shift.map((shift, index) => (
                      <div key={index} className="grid grid-cols-1 gap-5">
                        <Field name={`shift.${index}.day`}>
                          {({ field }: FieldProps) => (
                            <Select
                              options={getFilteredShiftDate(index)}
                              name={`shift.${index}.day`}
                              placeholder="e.g Monday"
                              label="Shift Day"
                              variant="plain"
                              value={shift.day}
                              onChange={handleChange}
                              onBlur={handleBlur}
                            />
                          )}
                        </Field>

                        <div className="grid grid-cols-2 gap-5">
                          <Field name={`shift.${index}.start_time`}>
                            {({ field }: FieldProps) => (
                              <PrimaryInput
                                name={`shift.${index}.start_time`}
                                type="time"
                                placeholder="00:00"
                                label="Shift Start Timing"
                                suffix={stIcons["clockIcon"]()}
                                variant="plain"
                              />
                            )}
                          </Field>
                          <Field name={`shift.${index}.close_time`}>
                            {({ field }: FieldProps) => (
                              <PrimaryInput
                                name={`shift.${index}.close_time`}
                                type="time"
                                placeholder="00:00"
                                label="Shift End Timing"
                                suffix={stIcons["clockIcon"]()}
                                variant="plain"
                              />
                            )}
                          </Field>
                          {values.shift.length > 1 && (
                            <button
                              type="button"
                              onClick={() => remove(index)}
                              className="text-red-500"
                            >
                              Remove Shift
                            </button>
                          )}
                          {index === values.shift.length - 1 && (
                            <button
                              type="button"
                              onClick={() =>
                                push({
                                  day: "",
                                  start_time: "",
                                  close_time: "",
                                })
                              }
                              className="bg-blue-500 text-green py-2 px-4 rounded"
                            >
                              Add Shift
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </FieldArray>

              <Field name="address">
                {({ field }: FieldProps) => (
                  <PrimaryInput
                    name="address"
                    placeholder="Home Address"
                    label="Home Address"
                    variant="plain"
                  />
                )}
              </Field>

              <Field name="details">
                {({ field }: FieldProps) => (
                  <PrimaryInput
                    name="details"
                    type="textarea"
                    placeholder="Additional Details"
                    label="Additional Details"
                    variant="plain"
                  />
                )}
              </Field>

              <div className="flex justify-end items-center gap-4 mt-[20px]">
                <button
                  type="button"
                  onClick={() => setOpensideBar(!opensideBar)}
                  className="text-black font-medium"
                >
                  <span className="underline">Cancel</span>
                </button>
                <button
                  type="submit"
                  className="bg-[#F17B3A] w-fit px-[3.125rem] py-[1.25rem] rounded-[0.625rem] text-white text-base font-medium"
                >
                  Save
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
