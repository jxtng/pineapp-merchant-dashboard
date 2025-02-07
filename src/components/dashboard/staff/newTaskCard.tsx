import { stIcons } from "@/src/assets/icons";
import { PrimaryInput } from "@/src/components/inputs/input";
import Spinner from "@/src/components/spinner";
import { sidebarOptionAtom } from "@/src/store/uiAtoms";
import { findDifferences, formatData } from "@/src/utils/function";
import { newTaskSchema } from "@/src/utils/schemas";
import { Field, FieldProps, Form, FormikProvider, useFormik } from "formik";
import { useAtom } from "jotai";
import { isEmpty } from "lodash";
import { InferType } from "yup";

const NewTaskCard = ({ data }: { data?: Record<string, any> }) => {
  const [opensideBar, setOpensideBar] = useAtom(sidebarOptionAtom);

  const initialValues: InferType<typeof newTaskSchema> = {
    staff_id: data?.staff?.user?.staff_id ?? "",
    title: data?.staff?.user?.title ?? "",
    inception_date: data?.staff?.user?.inception_date ?? "",
    deadline: data?.staff?.user?.deadline ?? "",
    // description: data?.staff?.user?.description ?? "",
  };

  const formik = useFormik({
    initialValues,
    validationSchema: newTaskSchema,
    onSubmit: (values) => {
      handleSubmit(values);
    },
  });

  const handleSubmit = async (values: InferType<typeof newTaskSchema>) => {
    // if (data) {
    //   const updatePayload = formatData(findDifferences(values, initialValues));
    //   updateStaffDetails.mutateAsync({
    //     staff_id: data?.staff?._id,
    //     ...updatePayload,
    //   });
    // } else {
    //   const newData = {
    //     ...values,
    //     role: values?.role?.toLocaleUpperCase(),
    //     image: base64Image as string,
    //     salary: Number(values.salary),
    //   };
    //   createStaff.mutate(newData, {
    //     onSuccess: () => {
    //       setOpensideBar(false);
    //       formik.resetForm();
    //     },
    //   });
    // }

    console.log(values);
  };

  // if (updateStaffDetails.isSuccess) {
  //   setOpensideBar(false);
  // }

  return (
    <FormikProvider value={formik}>
      <Form className="flex flex-col gap-5 px-4">
        <div className="flex flex-col gap-5 px-4 pb-8">
          <Field name="staff_id">
            {({ meta }: FieldProps) => (
              <PrimaryInput
                name="staff_id"
                label="Staff ID"
                placeholder="Enter Staff ID"
                variant="plain"
                value={formik.values.staff_id}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={meta.touched && meta.error ? meta.error : ""}
              />
            )}
          </Field>

          <Field name="title">
            {({ meta }: FieldProps) => (
              <PrimaryInput
                name="title"
                placeholder="e.g Take Inventory"
                label="Task Title"
                variant="plain"
                value={formik.values.title}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={meta.touched && meta.error ? meta.error : ""}
              />
            )}
          </Field>

          <div className="flex flex-col gap-5">
            <div className="basis-1/2">
              <Field name="inception_date">
                {({ field, meta }: FieldProps) => (
                  <PrimaryInput
                    type="date"
                    placeholder="00:00"
                    label="Inception Date"
                    suffix={stIcons["clockIcon"]()}
                    variant="plain"
                    {...field}
                    error={meta.touched && meta.error ? meta.error : ""}
                  />
                )}
              </Field>
            </div>

            <div className="basis-1/2">
              <Field name="deadline">
                {({ field, meta }: FieldProps) => (
                  <PrimaryInput
                    type="datetime-local"
                    label="Deadline"
                    placeholder="Select Deadline"
                    suffix={stIcons["clockIcon"]()}
                    variant="plain"
                    {...field}
                    error={meta.touched && meta.error ? meta.error : ""}
                  />
                )}
              </Field>
            </div>
          </div>

          <Field name="description">
            {({ field, meta }: FieldProps) => (
              <PrimaryInput
                {...field}
                type="textarea"
                placeholder="E.g Any Important Info"
                label="Task Description (Optional)"
                variant="plain"
                error={meta.touched && meta.error ? meta.error : ""}
              />
            )}
          </Field>

          <div className="flex justify-end items-center gap-4 mt-[20px]">
            <button
              type="button"
              // disabled={createStaff.isPending || updateStaffDetails?.isPending}
              onClick={() => {
                setOpensideBar(!opensideBar);
                formik.resetForm();
              }}
              className="text-black font-medium underline underline-offset-2 hover:no-underline"
            >
              <span className="underline">Cancel</span>
            </button>

            <button
              type="submit"
              disabled={
                // createStaff.isPending ||
                // updateStaffDetails?.isPending ||
                data && isEmpty(findDifferences(formik.values, initialValues))
              }
              className="bg-mid-green w-fit px-12 py-4 rounded-[10px] text-white text-base font-medium hover:bg-green transition-all duration-300"
            >
              {
                // createStaff.isPending || updateStaffDetails?.isPending
                true ? <Spinner /> : "Save & Assign"
              }
            </button>
          </div>
        </div>
      </Form>
    </FormikProvider>
  );
};

export default NewTaskCard;
