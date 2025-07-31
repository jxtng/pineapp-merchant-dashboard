import {
  bulkProductSchema,
  BulkProductsUploadInput,
  BulkProductsUploadOutput,
  bulkProductsUploadSchema,
  NewProductInput,
} from "@/features/products/product.schema";
import { DataGrid, GridColDef, ValueOptions } from "@mui/x-data-grid";
import {
  useFieldArray,
  UseFieldArrayReturn,
  useForm,
  UseFormReturn,
} from "react-hook-form";
import { PrimaryButton } from "../../button/button";
import { useMemo } from "react";
import useProductMutations, {
  useProductCategories,
} from "@/features/products/product.api";
import { classNames, propertyToString } from "@/lib/utils";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import { FaPlus } from "react-icons/fa6";
import { isEmpty } from "lodash";
import { z } from "zod/v4";
import { AddColumnButton, CustomColumnMenu } from "./BulkProductsTableActions";
import papaparse from "papaparse";

declare module "@mui/x-data-grid" {
  interface GridColumnMenuProps {
    form: UseFormReturn<
      BulkProductsUploadInput,
      unknown,
      BulkProductsUploadOutput
    >;
    columnFieldArray: UseFieldArrayReturn<BulkProductsUploadInput, "fields">;
    productFieldArray: UseFieldArrayReturn<BulkProductsUploadInput, "products">;
  }
}

export const BulkProductsTableForm = ({
  columnFieldArray,
  productFieldArray,
  form,
  onCancel,
}: {
  columnFieldArray: UseFieldArrayReturn<BulkProductsUploadInput, "fields">;
  productFieldArray: UseFieldArrayReturn<BulkProductsUploadInput, "products">;
  form: UseFormReturn<
    BulkProductsUploadInput,
    unknown,
    BulkProductsUploadOutput
  >;
  onCancel: () => void;
}) => {
  const { uploadBulkProducts } = useProductMutations();

  let prettifiedFormErrors = "";
  if (!isEmpty(form.formState.errors)) {
    const { error } = bulkProductsUploadSchema.safeParse(form.getValues());
    if (error) {
      prettifiedFormErrors = z.prettifyError(error);
      prettifiedFormErrors =
        prettifiedFormErrors.length > 50
          ? prettifiedFormErrors.slice(0, 50) + "..."
          : prettifiedFormErrors;
    }
  }

  const columns = useMemo<GridColDef[]>(
    () =>
      columnFieldArray.fields?.map((_field) => {
        const field = _field.value as keyof NewProductInput;

        const columnDef: GridColDef & { valueOptions?: ValueOptions[] } = {
          type: "string",
          field,
          editable: true,
          sortable: false,
          renderHeader: ({ field }) => (
            <span className="font-bold">{propertyToString(field)}</span>
          ),
        };

        columnDef.valueParser = (value, row: { __index: number }, column) => {
          const fieldName =
            column.field as keyof BulkProductsUploadInput["products"][number];
          form.setValue(`products.${row.__index}.${fieldName}`, value);
          return value;
        };

        return columnDef;
      }) ?? [],
    [columnFieldArray.fields, form],
  );

  const handleBatchProductsUpload = async (
    values: BulkProductsUploadOutput,
  ) => {
    const { products } = values;
    const csvString = papaparse.unparse(products, {
      quotes: true,
      header: true,
    });

    const csvFile = new File([csvString], "bulk-product.csv", {
      type: "text/csv;charset=utf-8;",
    });
    uploadBulkProducts.mutateWithToast(csvFile);
  };

  return (
    <div className="flex h-full flex-col gap-4">
      <DataGrid
        rows={productFieldArray.fields}
        columns={columns}
        editMode="row"
        slots={{ columnMenu: CustomColumnMenu }}
        slotProps={{
          columnMenu: { form, columnFieldArray, productFieldArray },
        }}
        className="min-h-[50vh]"
      />

      <div className="mt-auto flex justify-end gap-4">
        <AddColumnButton
          columnFieldArray={columnFieldArray}
          productFieldArray={productFieldArray}
        />
        <PrimaryButton size="sm">
          <FaPlus />
          Add Row
        </PrimaryButton>
        <PrimaryButton
          size="sm"
          variant="transparent"
          onClick={onCancel}
          className="ml-auto"
        >
          Cancel
        </PrimaryButton>
        <PrimaryButton
          onClick={form.handleSubmit(handleBatchProductsUpload, (error) => {
            toast.error("Form validation error.. scroll to see more");
            console.log(
              "error validating bulk product: ",
              error,
              "products",
              form.getValues("products"),
            );
          })}
          size="sm"
          isLoading={uploadBulkProducts.isPending}
          loadingText="Uploading..."
        >
          Upload Products
        </PrimaryButton>
      </div>
      {prettifiedFormErrors && (
        <>
          <pre className="mt-4 text-xs text-red-500">
            {prettifiedFormErrors}
          </pre>
          <PrimaryButton
            size="sm"
            variant="transparent"
            onClick={() => form.clearErrors()}
            className="self-start"
          >
            Clear
          </PrimaryButton>
        </>
      )}
    </div>
  );
};
