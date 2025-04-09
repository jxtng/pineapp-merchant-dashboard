import { PrimaryInput } from "@/src/components/inputs/input";
import { sidebarOptionAtom } from "@/src/store/uiAtoms";
import { Field, FieldProps, Form, FormikProvider, useFormik } from "formik";
import { useAtom } from "jotai";
import { useEffect, useState } from "react";
import Spinner from "../spinner";
import { useReservationMutations } from "@/src/hooks/dashboardQueries/reservationQueries";
import ImageUploader from "../imageUpload/imageUpload";
import { isEmpty } from "lodash";
import { reservableSchema } from "@/src/utils/schemas";
const EditRoomDetails = ({
  data,
}: {
  data?: Record<string, any> | null;
  handleClose: () => void;
}) => {
  const [opensideBar, setOpensideBar] = useAtom(sidebarOptionAtom);
  const [base64Image1, setBase64Image1] = useState<string | null>(null);
  const [base64Image2, setBase64Image2] = useState<string | null>(null);
  const [base64Image3, setBase64Image3] = useState<string | null>(null);
  const [base64Image4, setBase64Image4] = useState<string | null>(null);
  const { slotReservableMutation } = useReservationMutations();

  const initialValues = {
    name: data?.name ?? "",
    price: data?.price ?? undefined,
    capacity: data?.capacity ?? undefined,
    size: data?.size ?? "",
    description: data?.description ?? "",
    amenity: data?.amenity ?? "",
  };
  const formik = useFormik({
    initialValues,
    validationSchema: reservableSchema,
    enableReinitialize: true,
    onSubmit: (values) => {
      console.log({ values, data });
      handleSubmit(values);
    },
  });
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
    // Uncomment this part when you're done so that you can create new staff
    slotReservableMutation.mutateAsync({ _id: data?._id, ...values });
  };

  const closeForm = () => {
    setOpensideBar(false);
  };

  if (slotReservableMutation.isSuccess) {
    closeForm();
  }

  return (
    <FormikProvider value={formik}>
      <Form className="flex flex-col gap-5 px-4">
        <div className="flex flex-col gap-5 px-4">
          <Field name="name">
            {({ field, meta }: FieldProps) => (
              <PrimaryInput
                placeholder="A1"
                label="Room Name"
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
                placeholder="# 1"
                label="Room Price"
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
                placeholder="23 "
                label="Room Size"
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
                placeholder="e.g 12"
                label="Guest Capacity"
                type="number"
                variant="plain"
                {...field}
                error={meta.touched && meta.error ? meta.error : ""}
              />
            )}
          </Field>
          <div className="pt-6 flex flex-col gap-5">
            <Field name="description">
              {({ field, meta }: FieldProps) => (
                <PrimaryInput
                  placeholder="overlooking the city"
                  label="Description"
                  type={"textarea"}
                  variant="plain"
                  {...field}
                  error={meta.touched && meta.error ? meta.error : ""}
                />
              )}
            </Field>

            {/* <Field name="bed_configuration">
              {({ field, meta }: FieldProps) => (
                <PrimaryInput
                  placeholder="1 queen bed size"
                  label="Bed configuration"
                  variant="plain"
                  disabled
                  {...field}
                  error={meta.touched && meta.error ? meta.error : ''}
                />
              )}
            </Field> */}

            <Field name="amenity">
              {({ field, meta }: FieldProps) => (
                <PrimaryInput
                  placeholder="eg. wifi, tv, mini fridge"
                  label="Amenities"
                  variant="plain"
                  {...field}
                  error={meta.touched && meta.error ? meta.error : ""}
                />
              )}
            </Field>
          </div>
          <div className="w-full overflow-x-auto">
            <div className="flex gap-3">
              <ImageUploader
                apiImage=""
                variant="green"
                width={124}
                height={106}
                id="istView"
                placeholderText="1st view"
                onBase64Change={(base64String: string) => {
                  setBase64Image1(base64String);
                  // setFieldValue('image', base64String);
                }}
              />
              <ImageUploader
                apiImage=""
                variant="green"
                width={124}
                height={106}
                id="2ndView"
                isDisabled={isEmpty(base64Image1)}
                placeholderText="2nd view"
                onBase64Change={(base64String: string) => {
                  setBase64Image2(base64String);
                  // setFieldValue('image', base64String);
                }}
              />
              <ImageUploader
                apiImage={""}
                variant="green"
                width={124}
                height={106}
                id="3rdView"
                placeholderText="3rd view"
                isDisabled={!base64Image1 || !base64Image2}
                onBase64Change={(base64String: string) => {
                  setBase64Image3(base64String);
                  // setFieldValue('image', base64String);
                }}
              />
              <ImageUploader
                apiImage=""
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
                  // setFieldValue('image', base64String);
                }}
              />
            </div>
          </div>

          <div className="w-full items-end justify-end">
            <button
              className="bg-mid-green p-6 text-white font-normal rounded-[10px] text-base"
              type="submit"
              disabled={slotReservableMutation.isPending}
            >
              {slotReservableMutation.isPending ? <Spinner /> : "save"}
            </button>
          </div>
        </div>
      </Form>
    </FormikProvider>
  );
};

export default EditRoomDetails;
