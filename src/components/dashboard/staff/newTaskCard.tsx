import { stIcons } from "@/src/assets/icons";
import { PrimaryInput } from "@/src/components/inputs/input";
import Spinner from "@/src/components/spinner";
import { useTask } from "@/src/hooks/dashboardQueries/taskQueries";
import { sidebarOptionAtom } from "@/src/store/uiAtoms";
import { findDifferences, formatData } from "@/src/utils/function";
import { newTaskSchema } from "@/src/utils/schemas";
import { Field, FieldProps, Form, FormikProvider, useFormik } from "formik";
import { useAtom, useAtomValue } from "jotai";
import { isEmpty } from "lodash";
import { InferType } from "yup";

import { APIEndpoints } from "@/src/api/endpoints";
import { authAtom } from "@/src/store/authAtoms";
import api from "@/src/api/axios";
import axios from "axios";

const NewTaskCard = ({ data }: { data?: Record<string, any> }) => {
  const [opensideBar, setOpensideBar] = useAtom(sidebarOptionAtom);
  const { createTask, updateTask } = useTask();

  const auth: any = useAtomValue(authAtom);

  const initialValues: InferType<typeof newTaskSchema> = {
    staff_id: data?.staff?.user?.staff_id ?? "TT-8504143739",
    title: data?.staff?.user?.title ?? "Invent a task",
    inception_date: data?.staff?.user?.inception_date ?? "2020-04-01",
    deadline: data?.staff?.user?.deadline ?? "2025-05-01T00:00:00",
    description: data?.staff?.user?.description ?? "From Browser",
  };

  const formik = useFormik({
    initialValues,
    validationSchema: newTaskSchema,
    onSubmit: (values) => {
      handleSubmit(values);
    },
  });

  const handleSubmit = async (values: InferType<typeof newTaskSchema>) => {
    createTask.mutate(values, {
      onSuccess: () => {
        setOpensideBar(false);
        formik.resetForm();
      },
    });

    // try {
    //   const response = await axios.post(
    //     process.env.NEXT_PUBLIC_API_BASE_URL +
    //       APIEndpoints.merchantStaff.TASK(auth?.merchant),
    //     data,
    //     {
    //       headers: {
    //         Authorization: `Bearer ${process.env.NEXT_PUBLIC_TOKEN}`,
    //         "Content-Type": "application/json",
    //       },
    //       withCredentials: false,
    //     }
    //   );

    //   console.log("Success", response.data);
    // } catch (error) {
    //   console.log("MainError creating task", error);
    //   throw error;
    // }
  };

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
              disabled={createTask.isPending || updateTask?.isPending}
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
                createTask.isPending ||
                updateTask?.isPending ||
                (data && isEmpty(findDifferences(formik.values, initialValues)))
              }
              className="bg-mid-green w-fit px-12 py-4 rounded-[10px] text-white text-base font-medium hover:bg-green transition-all duration-300"
            >
              {createTask.isPending || updateTask?.isPending ? (
                <Spinner />
              ) : (
                "Save & Assign"
              )}
            </button>
          </div>
        </div>
      </Form>
    </FormikProvider>
  );
};

export default NewTaskCard;
