import { PrimaryInput } from "@/components/inputs/input";
import { sidebarOptionAtom } from "@/store/uiAtoms";
import { Field, FieldProps, Form, FormikProvider, useFormik } from "formik";
import { useAtom } from "jotai";
import { useEffect, useState } from "react";
import LegacySpinner from "../spinner";
import { useReservationMutations } from "@/hooks/dashboardQueries/reservationQueries";
import ImageUploader from "../imageUpload/imageUpload";
import { isEmpty } from "lodash";
import { reservableSchema } from "@/lib/schemas";
import { PrimaryButton } from "../button/button";

const EditRoomDetails = ({
  data,
  handleClose,
}: {
  data?: Record<string, any> | null;
  handleClose: () => void;
}) => {
  const [opensideBar, setOpensideBar] = useAtom(sidebarOptionAtom);
  const [base64Image1, setBase64Image1] = useState<string | null>(
    data?.image?.[0] || null,
  );
  const [base64Image2, setBase64Image2] = useState<string | null>(
    data?.image?.[1] || null,
  );
  const [base64Image3, setBase64Image3] = useState<string | null>(
    data?.image?.[2] || null,
  );
  const [base64Image4, setBase64Image4] = useState<string | null>(
    data?.image?.[3] || null,
  );

  const { slotReservableMutation } = useReservationMutations();

  const initialValues = {
    name: data?.name ?? "",
    price: data?.price ?? undefined,
    capacity: data?.capacity ?? undefined,
    size: data?.size ?? "",
    description: data?.description ?? "",
    amenity: data?.amenity ?? "",
    type: "room",
  };
  const formik = useFormik({
    initialValues,
    validationSchema: reservableSchema,
    enableReinitialize: true,
    onSubmit: (values) => {
      handleSubmit(values);
    },
  });

  // If in edit mode, mark all fields as touched initially
  useEffect(() => {
    if (data) {
      const touchedFields = Object.keys(formik.values).reduce(
        (acc, field) => {
          acc[field] = true;
          return acc;
        },
        {} as Record<string, boolean>,
      );
      formik.setTouched(touchedFields);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data]);

  useEffect(() => {
    const nonEmptyImages = [
      base64Image1,
      base64Image2,
      base64Image3,
      base64Image4,
    ].filter((img) => !isEmpty(img));
    formik.setFieldValue("images", nonEmptyImages);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [base64Image1, base64Image2, base64Image3, base64Image4]);

  const handleSubmit = async (values: any) => {
    slotReservableMutation.mutateAsync({
      _id: data?._id,
      ...values,
      price: parseFloat(values.price),
      size: parseFloat(values.size),
      capacity: parseInt(values.capacity, 10),
    });
  };

  const closeForm = () => {
    setOpensideBar(false);
  };

  if (slotReservableMutation.isSuccess) {
    closeForm();
  }

  const isFormValid = formik.isValid && Object.keys(formik.touched).length > 0;

  return (
    <FormikProvider value={formik}>
      <Form className="flex flex-col gap-5 px-4">
        <Field name="name">
          {({ field, meta }: FieldProps) => (
            <PrimaryInput
              placeholder="Enter room name (e.g., Suite 101)"
              label="Room Name *"
              variant="plain"
              type="text"
              {...field}
              error={meta.touched && meta.error ? meta.error : ""}
            />
          )}
        </Field>
        <Field name="price">
          {({ field, meta }: FieldProps) => (
            <PrimaryInput
              placeholder="Enter room price per night"
              label="Room Price *"
              variant="plain"
              type="number"
              {...field}
              error={meta.touched && meta.error ? meta.error : ""}
            />
          )}
        </Field>
        <Field name="size">
          {({ field, meta }: FieldProps) => (
            <PrimaryInput
              placeholder="Enter room size in square meters"
              label="Room Size *"
              variant="plain"
              type="number"
              {...field}
              error={meta.touched && meta.error ? meta.error : ""}
            />
          )}
        </Field>
        <Field name="capacity">
          {({ field, meta }: FieldProps) => (
            <PrimaryInput
              placeholder="Enter maximum number of guests"
              label="Guest Capacity *"
              type="number"
              variant="plain"
              {...field}
              error={meta.touched && meta.error ? meta.error : ""}
            />
          )}
        </Field>
        <div className="flex flex-col gap-5 pt-6">
          <Field name="description">
            {({ field, meta }: FieldProps) => (
              <PrimaryInput
                placeholder="Enter room description (e.g., Luxury suite with city view and private balcony)"
                label="Description"
                type="textarea"
                variant="plain"
                {...field}
                error={meta.touched && meta.error ? meta.error : ""}
              />
            )}
          </Field>

          <Field name="amenity">
            {({ field, meta }: FieldProps) => (
              <PrimaryInput
                placeholder="Enter amenities separated by commas (e.g., WiFi, Smart TV, Mini Bar)"
                label="Amenities"
                variant="plain"
                {...field}
                error={meta.touched && meta.error ? meta.error : ""}
              />
            )}
          </Field>
        </div>
        {/* <div className="w-full overflow-x-auto">
          <div className="flex gap-3">
            <ImageUploader
              apiImage={base64Image1 || ""}
              variant="green"
              width={124}
              height={106}
              id="1stView"
              placeholderText="1st view"
              onBase64Change={(base64String: string) => {
                setBase64Image1(base64String);
              }}
            />
            <ImageUploader
              apiImage={base64Image2 || ""}
              variant="green"
              width={124}
              height={106}
              id="2ndView"
              isDisabled={isEmpty(base64Image1)}
              placeholderText="2nd view"
              onBase64Change={(base64String: string) => {
                setBase64Image2(base64String);
              }}
            />
            <ImageUploader
              apiImage={base64Image3 || ""}
              variant="green"
              width={124}
              height={106}
              id="3rdView"
              placeholderText="3rd view"
              isDisabled={!base64Image1 || !base64Image2}
              onBase64Change={(base64String: string) => {
                setBase64Image3(base64String);
              }}
            />
            <ImageUploader
              apiImage={base64Image4 || ""}
              variant="green"
              width={124}
              height={106}
              id="4thView"
              placeholderText="4th view"
              isDisabled={
                isEmpty(base64Image1) ||
                isEmpty(base64Image2) ||
                isEmpty(base64Image3)
              }
              onBase64Change={(base64String: string) => {
                setBase64Image4(base64String);
              }}
            />
          </div>
        </div> */}

        <div className="flex w-full items-end justify-end gap-4">
          <PrimaryButton
            variant="transparent"
            className="w-auto"
            onClick={closeForm}
          >
            Cancel
          </PrimaryButton>
          <PrimaryButton
            variant="mid-green"
            className="w-auto"
            type="submit"
            disabled={slotReservableMutation.isPending || !isFormValid}
          >
            {slotReservableMutation.isPending ? (
              <LegacySpinner />
            ) : (
              "Save Room Details"
            )}
          </PrimaryButton>
        </div>
      </Form>
    </FormikProvider>
  );
};

export default EditRoomDetails;
