"use client";
import React, { useEffect, useState } from "react";
import {
  Field,
  FieldArray,
  FieldArrayRenderProps,
  FieldProps,
  Form,
  FormikProvider,
  useFormik,
} from "formik";
import { stIcons } from "@/src/assets/icons";
import { PrimaryInput } from "@/src/components/inputs/input";
import { AddButton, PrimaryButton } from "@/src/components/button/button";
import { classNames, formatIsoDate } from "@/src/utils/function";
import { MdEdit, MdSave } from "react-icons/md";
import { staffPerformanceSchema } from "@/src/utils/schemas";
import { FaPlus } from "react-icons/fa6";
import * as Yup from "yup";
import { TbLoader2 } from "react-icons/tb";
import {
  Description,
  Dialog,
  DialogPanel,
  DialogTitle,
} from "@headlessui/react";
import StarRating, { ratings } from "./rating";
import { useStaffPerformance } from "@/src/hooks/dashboardQueries/useStaffPerformance";
import StaffInformation from "./staffInformation";
import { isEmpty } from "lodash";

const getCompatibleDateFormat = (isoDateString: string | undefined) => {
  if (!isoDateString) return "";

  const padNumber = (number: number) => (number < 10 ? `0${number}` : number);

  const convertedDate = new Date(isoDateString);
  return convertedDate.toString() == "Invalid Date"
    ? ""
    : `${convertedDate.getFullYear()}-${padNumber(
        convertedDate.getMonth()
      )}-${padNumber(convertedDate.getDate())}`;
};

const PerformanceForm: React.FC<{
  data?: Partial<
    Yup.InferType<typeof staffPerformanceSchema> & { _id: string }
  >;
}> = ({ data }) => {
  const { createReview, updateReview } = useStaffPerformance();
  const [currentStaff, setCurrentStaff] = useState<any>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const mode = isEmpty(data) ? "create" : "update";

  const initialValues = {
    staff_id: data?.staff_id ?? "",
    review_start_date: getCompatibleDateFormat(data?.review_start_date),
    review_end_date: getCompatibleDateFormat(data?.review_end_date),
    metrics: data?.metrics ?? [],
    next_steps: data?.next_steps ?? "",
  };

  const onSubmit = (values: Yup.InferType<typeof staffPerformanceSchema>) => {
    const onSettled = () => formik.setSubmitting(false);
    const onSuccess = () => setIsDialogOpen(true);

    if (mode === "update") {
      // Update review
      updateReview.mutate(
        { ...values, review_id: data?._id ?? "" },
        { onSuccess, onSettled }
      );
    } else {
      // Create review
      createReview.mutate(values, { onSuccess, onSettled });
    }
  };

  const formik = useFormik({
    initialValues,
    onSubmit,
    validationSchema: staffPerformanceSchema,
  });

  useEffect(() => {
    if (!currentStaff) return;

    formik.setFieldValue("staff_id", currentStaff?.staff_id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentStaff]);

  const summaryRating =
    formik.values.metrics?.reduce(
      (sum, m: { score: number }) => sum + (m?.score ?? 0),
      0
    ) / formik.values.metrics.length || 0;

  const attendanceMetrics = {
    Date: new Date(currentStaff?.attendance?.date).toLocaleDateString(),
    "Shift Start": currentStaff?.attendance?.shift?.start ?? "NONE",
    "Shift End": currentStaff?.attendance?.shift?.end ?? "NONE",
    Status: currentStaff?.attendance?.status ?? "NONE",
  };

  if (attendanceMetrics.Date === "Invalid Date") {
    attendanceMetrics.Date = "NONE";
  }

  return (
    <div className="p-8 pt-0">
      <h1 className="font-bold text-xl mb-4">
        {mode === "update"
          ? `Editing Review: ${formik.values.staff_id}`
          : "New Performance Review"}
      </h1>

      <StaffInformation
        mode={mode}
        currentStaff={currentStaff}
        setCurrentStaff={setCurrentStaff}
      />

      {formik.errors.staff_id && (
        <div className="text-sx text-center text-red-500 border border-red-500 rounded p-2 my-2">
          {formik.errors.staff_id}
        </div>
      )}

      <FormikProvider value={formik}>
        <Form className="flex flex-col gap-4">
          <h2 className="text-lg font-bold">Review Period:</h2>
          <div className="flex *:grow gap-4">
            <Field name="review_start_date">
              {({ field, meta }: FieldProps) => (
                <PrimaryInput
                  placeholder="Select Start Date"
                  label="Start Date"
                  variant="plain"
                  type="date"
                  {...field}
                  error={meta.touched && meta.error ? meta.error : ""}
                />
              )}
            </Field>
            <Field name="review_end_date">
              {({ field, meta }: FieldProps) => (
                <PrimaryInput
                  placeholder="Select End Date"
                  label="End Date"
                  variant="plain"
                  type="date"
                  {...field}
                  error={meta.touched && meta.error ? meta.error : ""}
                />
              )}
            </Field>
          </div>

          {currentStaff && (
            <>
              <h2 className="text-lg font-bold">
                Attendance Metrics of Current Staff:
              </h2>

              <div className="text-primary-light/80 text-sm italic">
                &bull; Attendance and Punctuality
              </div>

              <div className="attendance-metrics flex flex-wrap justify-center gap-4">
                {Object.entries(attendanceMetrics).map(([label, value]) => (
                  <div
                    key={label + value}
                    className="metric font-semibold text-sm text-center text-neutral-800 grow p-2 border border-green/30 rounded"
                  >
                    {label} : <span className="italic">{value}</span>
                  </div>
                ))}
              </div>
            </>
          )}

          <h2 className="text-lg font-bold">Performance Metrics:</h2>

          <div className="text-primary-light/80 text-sm italic">
            &bull; Performance Summary
          </div>

          <FieldArray name="metrics">
            {(arrayHelpers) => (
              <div className="flex flex-col gap-4">
                {formik.values.metrics.map((_, index) => (
                  <PerformanceMetric
                    key={index}
                    arrayHelpers={arrayHelpers}
                    formik={formik}
                    index={index}
                  />
                ))}
                <AddButton
                  className="self-end !flex-row !items-center !gap-2"
                  onClick={() => {
                    arrayHelpers.push({
                      name: "",
                      score: 1,
                      status: ratings[1].value,
                    });
                  }}
                >
                  <FaPlus />
                  Add Metric
                </AddButton>
              </div>
            )}
          </FieldArray>

          {typeof formik.errors.metrics === "string" && (
            <div className="text-sx text-center text-red-500 border border-red-500 rounded p-2">
              {formik.errors.metrics}
            </div>
          )}

          <h2 className="text-lg font-bold">Supporting Information:</h2>

          <Field name="next_steps">
            {({ field, meta }: FieldProps) => (
              <PrimaryInput
                placeholder="For example, any actionable steps the staff can take to enhance their performance ratings."
                label="Next Steps:(Optional)"
                variant="plain"
                type="textarea"
                {...field}
                error={meta.touched && meta.error ? meta.error : ""}
              />
            )}
          </Field>

          <h2 className="text-lg font-bold">Overall Performance Rating</h2>

          <div className="summary bg-primary-light/10 border border-primary-light rounded-2xl p-6 mb-4 flex gap-4 items-center justify-center flex-wrap text-xl font-bold">
            <StarRating value={summaryRating} />
            <div className="separator text-3xl">&bull;</div>
            {Math.round(summaryRating * 100) / 100}/5
            <div className="separator text-3xl">&bull;</div>
            <div
              className={classNames(
                "status capitalize",
                ratings[Math.round(summaryRating)].fg
              )}
            >
              {ratings[Math.round(summaryRating)].value.replace(/_/g, " ")}
            </div>
          </div>

          {!formik.isValid && (
            <div className="text-red-700 italic text-sx">
              Some form field have issues, fix them before submitting...
            </div>
          )}

          <PrimaryButton type="submit" disabled={formik.isSubmitting}>
            {formik.isSubmitting ? (
              <TbLoader2 className="animate-spin size-6" />
            ) : mode === "create" ? (
              "Create Review"
            ) : (
              "Update Review"
            )}
          </PrimaryButton>
        </Form>
      </FormikProvider>

      <Dialog
        open={isDialogOpen}
        onClose={() => setIsDialogOpen(false)}
        className="relative z-50"
      >
        <div className="fixed inset-0 flex w-screen items-center justify-center p-4 bg-neutral-800/80">
          <DialogPanel className="max-w-lg space-y-4 rounded shadow bg-white p-8">
            <div className="flex justify-center">
              {stIcons["successSticker"]()}
            </div>
            <DialogTitle className="font-bold text-xl text-center">
              Staff Performance Review{" "}
              {mode === "update" ? "Update" : "Creation"} Successful
            </DialogTitle>
            <Description>
              Staff ID: {formik.values.staff_id} performance review has been{" "}
              {mode === "update" ? "updated" : "created"}. Click the &apos;Send
              to Staff&apos;s Email&apos; button to share the review results
              with the staff.
            </Description>
            <div className="flex gap-4">
              <PrimaryButton
                variant="transparent"
                onClick={() => {
                  if (mode === "create") formik.resetForm();
                  setIsDialogOpen(false);
                }}
              >
                Close
              </PrimaryButton>
              <PrimaryButton
                onClick={() => {
                  if (mode === "create") formik.resetForm();
                  setIsDialogOpen(false);
                }}
              >
                Send to Staff
              </PrimaryButton>
            </div>
          </DialogPanel>
        </div>
      </Dialog>
    </div>
  );
};

const PerformanceMetric: React.FC<{
  arrayHelpers: FieldArrayRenderProps;
  formik: any;
  index: number;
}> = ({ arrayHelpers, formik, index }) => {
  const [editing, setEditing] = useState(false);

  const metricValues = formik.values.metrics?.[index];

  return (
    <>
      <div className="perf-metric grid grid-cols-8 items-center rounded border border-green/30 py-2 px-4">
        <div
          className={classNames(
            "metric-name-area col-span-3 flex items-center gap-2",
            !metricValues?.name && "italic text-neutral-400"
          )}
        >
          {editing ? (
            <Field name={`metrics.${index}.name`}>
              {({ field, meta }: FieldProps) => (
                <PrimaryInput
                  placeholder="Enter metric name"
                  variant="plain"
                  {...field}
                  bg="w-full h-full"
                />
              )}
            </Field>
          ) : (
            metricValues?.name || "Untitled"
          )}
          <button
            type="button"
            onClick={() => setEditing(!editing)}
            className="p-2 rounded-md hover:bg-neutral-200 transition-colors duration-300"
          >
            {editing ? <MdSave /> : <MdEdit />}
          </button>
        </div>
        <div className="rating-wrapper-area col-span-3 flex items-center gap-4">
          <StarRating
            value={metricValues?.score}
            onValueChange={(value) => {
              formik.setFieldValue(`metrics.${index}.score`, value);
              formik.setFieldValue(
                `metrics.${index}.status`,
                ratings[value].value
              );
            }}
          />
          <div className="rating-percentage">
            {Math.round(((metricValues?.score ?? 0) / 5) * 100)}%
          </div>
        </div>
        <div className="status-section col-span-2 flex gap-4 justify-between">
          <div
            className={classNames(
              "rating-status w-fit justify-self-auto flex items-center justify-center px-2 py-1 rounded-md text-xs text-white tracking-wider",
              ratings[metricValues?.score ?? 0].bg
            )}
          >
            {ratings[metricValues?.score ?? 0].value.replace(/_/g, " ")}
          </div>
          <button
            type="button"
            className="p-2 rounded-md hover:bg-neutral-200 transition-colors duration-300 text-red-500 [&_svg]:size-3"
            onClick={() => {
              arrayHelpers.remove(index);
            }}
          >
            {stIcons["x"]()}
          </button>
        </div>
      </div>
      {formik.errors.metrics && Array.isArray(formik.errors.metrics) && (
        <div className="errors grid grid-cols-8 text-sx text-red-500">
          <div className="name-error col-span-3">
            {formik.errors.metrics[index]?.name}
          </div>
          <div className="score-error col-span-5">
            {formik.errors.metrics[index]?.score}
          </div>
        </div>
      )}
    </>
  );
};

export default PerformanceForm;
