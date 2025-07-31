import * as React from "react";
import Dialog from "@mui/material/Dialog";
import Slide from "@mui/material/Slide";
import { TransitionProps } from "@mui/material/transitions";
import Papa from "papaparse";
import {
  bulkProductFields,
  BulkProductsUploadInput,
  BulkProductsUploadOutput,
  bulkProductsUploadSchema,
} from "@/features/products/product.schema";
import { BulkProductsTableForm } from "./BulkProductsTableForm";
import LegacySpinner from "../../spinner";
import { classNames, stringToProperty } from "@/lib/utils";
import { FaUpload } from "react-icons/fa6";
import { useFieldArray, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { openFileDialog } from "@/lib/form.util";
import toast from "react-hot-toast";
import { PrimaryButton } from "../../button/button";
import { MdCancel } from "react-icons/md";
import useProductMutations from "@/features/products/product.api";

const Transition = React.forwardRef(function Transition(
  props: TransitionProps & {
    children: React.ReactElement<unknown>;
  },
  ref: React.Ref<unknown>,
) {
  return <Slide direction="up" ref={ref} {...props} />;
});

export const BulkProductUploadDialog = ({
  render,
}: {
  render: (openDialog: React.MouseEventHandler) => React.ReactNode;
}) => {
  const [open, setOpen] = React.useState(false);
  const [isLoadingCsv, setIsLoadingCsv] = React.useState(false);
  const { uploadBulkProducts } = useProductMutations();

  const form = useForm<
    BulkProductsUploadInput,
    unknown,
    BulkProductsUploadOutput
  >({
    defaultValues: { products: [], fields: [] },
    resolver: zodResolver(bulkProductsUploadSchema),
  });

  const columnFieldArray = useFieldArray({
    control: form.control,
    name: "fields",
  });

  const productFieldArray = useFieldArray({
    control: form.control,
    name: "products",
  });

  const bulkProductsFile = form.watch("file");

  const parseProduct = (product: unknown, index: number) => {
    const rawProduct = product as BulkProductsUploadInput["products"][number];
    const parsedProduct: BulkProductsUploadInput["products"][number] = {
      __index: index,
    };
    for (const field in rawProduct) parsedProduct[field] = rawProduct[field];
    return parsedProduct;
  };

  const handleCSVLoad = async () => {
    const files = await openFileDialog();
    if (!files || files.length <= 0) return toast.error("No file selected");

    setIsLoadingCsv(true);

    Papa.parse(files[0], {
      complete: (result) => {
        if (result.errors.length > 0) {
          form.setValue("file", files[0]);
          return;
        }

        form.setValue("products", result.data.map(parseProduct));
        form.setValue(
          "fields",
          result.meta.fields?.map((field) => ({
            value: stringToProperty(field),
          })) ?? [],
        );
      },
      header: true,
      dynamicTyping: true,
      skipEmptyLines: true,
    });

    setIsLoadingCsv(false);
  };

  console.log("pcsv", productFieldArray.fields);
  return (
    <React.Fragment>
      {render(() => setOpen(true))}
      <Dialog
        open={open}
        slots={{ transition: Transition }}
        sx={{
          ".MuiDialog-paper": {
            maxWidth: "calc(100vw - 1rem)",
            maxHeight: "calc(100vh - 1rem)",
            height: "100%",
            borderRadius: 1,
            p: "1rem",
          },
        }}
        fullScreen
        fullWidth
      >
        <div className="flex h-full flex-col gap-4">
          <div>
            <h2 className="text-2xl font-bold">Bulk Product Upload</h2>
            <p className="w-fit rounded-md border-amber-500 bg-amber-100 p-4 text-sm">
              Make sure the table below satisfies/includes the following fields.
              Only the fields listed below will be considered. <br />
              Fields highlighed <span className="text-red-500">red</span> are
              required
            </p>
            <ul className="mt-2 flex flex-wrap gap-1 text-sm">
              {bulkProductFields.map(({ field, required }) => {
                const isInTable = columnFieldArray.fields.find(
                  (tableField) => tableField.value === field,
                );
                return (
                  <li
                    key={field}
                    className={classNames(
                      "rounded-md border p-1",
                      isInTable
                        ? "border-green-700 bg-green-100 text-green-700"
                        : required
                          ? "border-red-700 bg-red-500 text-white"
                          : "border-amber-500 bg-yellow-100 text-amber-700",
                    )}
                    title={isInTable ? "Already in table" : "Not in table"}
                  >
                    {field}
                  </li>
                );
              })}
            </ul>
          </div>
          {isLoadingCsv ? (
            <div className="flex size-full items-center justify-center">
              <LegacySpinner size="md:size-16 size-12" />
            </div>
          ) : productFieldArray.fields.length > 0 ? (
            <BulkProductsTableForm
              productFieldArray={productFieldArray}
              columnFieldArray={columnFieldArray}
              form={form}
              onCancel={() => {
                setOpen(false);
                form.setValue("products", []);
                form.setValue("fields", []);
              }}
            />
          ) : bulkProductsFile instanceof File ? (
            <div className="flex size-full flex-col items-center justify-center gap-4 rounded-md border border-dashed p-4">
              <div>
                <MdCancel className="size-20 text-green-700" />
                {bulkProductsFile.name}
              </div>
              File cannot be previewed but can still be uploaded. Only CSV files
              can be previewed and edited.
              <PrimaryButton
                onClick={() => {
                  uploadBulkProducts.mutateWithToast(bulkProductsFile);
                }}
                disabled={uploadBulkProducts.isPending}
              >
                Upload File Anyhow
              </PrimaryButton>
              <PrimaryButton
                variant="transparent"
                onClick={handleCSVLoad}
                disabled={uploadBulkProducts.isPending}
              >
                Change File
              </PrimaryButton>
            </div>
          ) : (
            <button
              className="flex size-full flex-col items-center justify-center gap-4 rounded-md border border-dashed p-4 hover:bg-primary/10"
              onClick={handleCSVLoad}
            >
              <FaUpload />
              Click to upload file
            </button>
          )}
        </div>
      </Dialog>
    </React.Fragment>
  );
};
