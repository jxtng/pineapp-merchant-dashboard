"use client";
import React, { useState } from "react";
import {
  Field,
  FieldArray,
  FieldArrayRenderProps,
  FieldProps,
  Form,
  Formik,
} from "formik";
import { stIcons } from "@/src/assets/icons";
import { PrimaryInput } from "@/src/components/inputs/input";
import { AddButton, PrimaryButton } from "@/src/components/button/button";
import { classNames } from "@/src/utils/function";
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
import StarRating from "./rating";

const attendanceReview: { label: string; value: string | number }[] = [
  {
    label: "Scheduled Shift",
    value: 90,
  },
  {
    label: "Attended Shifts",
    value: "84 (94%)",
  },
  {
    label: "Late Arrivals",
    value: 3,
  },
  {
    label: "Absences",
    value: 5,
  },
];

const metricStatuses = [
  {
    value: "NONE",
    className: "bg-neutral-500 italic",
    textClassNames: "text-neutral-800 italic",
  },
  { value: "POOR", className: "bg-red-500", textClassNames: "text-red-800" },
  {
    value: "FAIR",
    className: "bg-amber-500",
    textClassNames: "text-amber-800",
  },
  {
    value: "GOOD",
    className: "bg-purple-500",
    textClassNames: "text-purple-800",
  },
  {
    value: "VERY_GOOD",
    className: "bg-blue-500",
    textClassNames: "text-blue-800",
  },
  {
    value: "EXCELLENT",
    className: "bg-light-green",
    textClassNames: "text-green",
  },
];

const PerformanceForm = () => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const initialValues = {
    review_start_date: "",
    review_end_date: "",
    metrics: [],
    next_steps: "",
  };

  const onSubmit = (values: Yup.InferType<typeof staffPerformanceSchema>) => {
    console.log(values);

    // if submitted successful
    setIsDialogOpen(true);
  };

  return (
    <div className="p-8 pt-0">
      <h1 className="font-bold text-xl mb-4">New Performance Review</h1>
      <div className="overview-card bg-light-green/20 rounded-2xl p-6 mb-4">
        <h1 className=" flex gap-2 items-center justify-center font-extrabold text-xl text-secondary mb-4">
          {stIcons["bulb"]()}
          Staff Information
        </h1>

        <div className="flex gap-2 items-center justify-center flex-wrap">
          {["Name:John", "Position:Manager"].map((item) => (
            <div
              className="info py-2 px-12 rounded border border-gray-300 bg-gray-100 text-sm text-medium"
              key={item}
            >
              {item}
            </div>
          ))}
        </div>
      </div>

      <Formik
        initialValues={initialValues}
        onSubmit={onSubmit}
        validationSchema={staffPerformanceSchema}
      >
        {(formik) => {
          const summaryRating =
            formik.values.metrics?.reduce(
              (sum, m: { score: number }) => sum + (m?.score ?? 0),
              0
            ) / formik.values.metrics.length || 0;

          return (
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

              <h2 className="text-lg font-bold">
                Attendance Metrics (This get fetched from the Attendance
                Interface):
              </h2>

              <div className="text-light-green/80 text-sm italic">
                &bull; Attendance and Punctuality
              </div>

              <div className="attendance-metrics flex flex-wrap justify-center gap-4">
                {attendanceReview.map(({ label, value }) => (
                  <div
                    key={label + value}
                    className="metric font-semibold text-sm text-center text-neutral-800 grow p-2 border border-green/30 rounded"
                  >
                    {label} : {value}
                  </div>
                ))}
              </div>

              <h2 className="text-lg font-bold">Performance Metrics:</h2>

              <div className="text-light-green/80 text-sm italic">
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
                          status: metricStatuses[1].value,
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
                <div className="text-sx text-center text-red-500 border rounded p-2">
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

              <div className="summary bg-light-green/10 border border-light-green rounded-2xl p-6 mb-4 flex gap-4 items-center justify-center flex-wrap text-xl font-bold tracking-wider">
                <StarRating value={summaryRating} />
                <div className="separator text-3xl">&bull;</div>
                {summaryRating}/5
                <div className="separator text-3xl">&bull;</div>
                <div
                  className={classNames(
                    "status capitalize",
                    metricStatuses[Math.round(summaryRating)].textClassNames
                  )}
                >
                  {metricStatuses[Math.round(summaryRating)].value.replace(
                    /_/g,
                    " "
                  )}
                </div>
              </div>

              <PrimaryButton type="submit" disabled={formik.isSubmitting}>
                {formik.isSubmitting ? (
                  <TbLoader2 className="animate-spin size-[4rem]" />
                ) : (
                  "Submit"
                )}
              </PrimaryButton>

              {!formik.isValid && (
                <div className="text-red-700 italic text-sx">
                  Some form field have issues, fix them before submitting...
                </div>
              )}
            </Form>
          );
        }}
      </Formik>

      <Dialog
        open={isDialogOpen}
        onClose={() => setIsDialogOpen(false)}
        className="relative z-50"
      >
        <div className="fixed inset-0 flex w-screen items-center justify-center p-4 bg-black/80">
          <DialogPanel className="max-w-lg space-y-4 rounded shadow bg-white p-8">
            <div className="flex justify-center">
              {stIcons["successSticker"]()}
            </div>
            <DialogTitle className="font-bold text-xl text-center">
              Staff Performance Review Creation Successful
            </DialogTitle>
            <Description>
              Staff ID: NTA12345 performance review has been updated. Click the
              &apos;Send to Staff&apos;s Email&apos; button to share the review
              results with the staff.
            </Description>
            <div className="flex gap-4">
              <PrimaryButton
                variant="transparent"
                onClick={() => setIsDialogOpen(false)}
              >
                Close
              </PrimaryButton>
              <PrimaryButton onClick={() => setIsDialogOpen(false)}>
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
                metricStatuses[value].value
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
              metricStatuses[metricValues?.score ?? 0].className
            )}
          >
            {metricStatuses[metricValues?.score ?? 0].value}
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
