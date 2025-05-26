import { stIcons } from "@/src/assets/icons";
import { PrimaryInput } from "@/src/components/inputs/input";
import Spinner from "@/src/components/spinner";
import { useTask } from "@/src/hooks/dashboardQueries/taskQueries";
import { sidebarOptionAtom } from "@/src/store/uiAtoms";
import { findDifferences } from "@/src/utils/function";
import { newTaskSchema } from "@/src/utils/schemas";
import { Field, FieldProps, Form, FormikProvider, useFormik } from "formik";
import { useAtom } from "jotai";
import { isEmpty } from "lodash";
import { InferType } from "yup";

interface NewTaskCardProps {
  data?: Record<string, any>;
  onCancel?: () => void;
}

const NewTaskCard = ({ data, onCancel }: NewTaskCardProps) => {
  const [opensideBar, setOpensideBar] = useAtom(sidebarOptionAtom);
  const { createTask, updateTask } = useTask();

  const formatDateForInput = (dateString?: string) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    // Format to YYYY-MM-DDThh:mm format for datetime-local input
    return date.toISOString().slice(0, 16);
  };

  const formatDateForSubmission = (dateString: string) => {
    if (!dateString) return "";
    // Ensure the date is in full ISO format with timezone
    return new Date(dateString).toISOString();
  };

  const initialValues: InferType<typeof newTaskSchema> = {
    staff_id: data?.staff?._id ?? "",
    title: data?.title ?? "",
    inception_date: formatDateForInput(data?.inception_date) ?? "",
    deadline: formatDateForInput(data?.deadline) ?? "",
    description: data?.description ?? "",
  };

  const formik = useFormik({
    initialValues,
    validationSchema: newTaskSchema,
    onSubmit: (values) => {
      const formattedValues = {
        ...values,
        inception_date: formatDateForSubmission(values.inception_date),
        deadline: formatDateForSubmission(values.deadline),
      };
      handleSubmit(formattedValues);
    },
  });

  const handleSubmit = async (values: InferType<typeof newTaskSchema>) => {
    if (data) {
      updateTask.mutate(
        { taskId: data?._id, ...values },
        {
          onSuccess: () => {
            setOpensideBar(false);
          },
        }
      );
    } else {
      createTask.mutate(values, {
        onSuccess: () => {
          setOpensideBar(false);
          formik.resetForm();
        },
      });
    }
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
                disabled={!!data} // Disable field when editing (data prop exists)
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
                    type="datetime-local"
                    placeholder="Select Date"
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
                setOpensideBar(false);
                formik.resetForm();
                onCancel?.();
              }}
              className="text-neutral-800 font-medium underline underline-offset-2 hover:no-underline"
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
              className="bg-primary w-fit px-12 py-4 rounded-[10px] text-white text-base font-medium hover:bg-primary transition-all duration-300"
            >
              {createTask.isPending || updateTask?.isPending ? (
                <Spinner />
              ) : data ? (
                "Update Task"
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
