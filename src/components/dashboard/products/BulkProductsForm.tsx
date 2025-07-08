import {
  BulkProductsUploadInput,
  BulkProductsUploadOutput,
  bulkProductsUploadSchema,
  NewProductInput,
  ParsedCsvBulkProduct,
} from "@/src/schemas/product.schema";

import { DataGrid, GridColDef, ValueOptions } from "@mui/x-data-grid";
import {
  Controller,
  useFieldArray,
  UseFieldArrayReturn,
  useForm,
  UseFormReturn,
} from "react-hook-form";
import { PrimaryButton } from "../../button/button";
import { Fragment, useMemo, useState } from "react";
import { useProductCategories } from "@/src/hooks/dashboardQueries/productQueries";
import {
  classNames,
  propertyToString,
  stringToProperty,
} from "@/src/utils/function";
import { zodResolver } from "@hookform/resolvers/zod";
import { GridColumnMenuProps } from "@mui/x-data-grid";
import {
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  Input,
  ListItemIcon,
  ListItemText,
  MenuItem,
  Stack,
} from "@mui/material";
import { FaEdit } from "react-icons/fa";
import { PrimaryInput } from "../../inputs/input";
import toast from "react-hot-toast";
import { FaPlus, FaTrash, FaTriangleExclamation } from "react-icons/fa6";
import DeleteConfirmationModal from "../../modals/DeleteConfirmationModal";
import { isEmpty } from "lodash";
import { z } from "zod/v4";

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

export const BulkProductsForm = ({
  products: rawProducts,
  fields: rawFields,
  onCancel,
}: ParsedCsvBulkProduct & { onCancel: () => void }) => {
  const form = useForm<
    BulkProductsUploadInput,
    unknown,
    BulkProductsUploadOutput
  >({
    defaultValues: {
      products: rawProducts,
      fields: rawFields ?? [],
    } as BulkProductsUploadInput,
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

  const { data: { categories } = {} } = useProductCategories();

  let prettifiedFormErrors = "";
  if (!isEmpty(form.formState.errors)) {
    const { error } = bulkProductsUploadSchema.safeParse(form.getValues());
    if (error) {
      prettifiedFormErrors = z.prettifyError(error);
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

        if (field === "category") {
          columnDef.type = "singleSelect";
          columnDef.valueOptions = categories?.map((cat) => ({
            label: cat.name,
            value: cat._id,
          }));
        }

        if (field === "image") {
          columnDef.renderCell = ({ row }) => {
            return (
              <input
                type="file"
                className="file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input shadow-xs flex h-9 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base outline-none transition-[color,box-shadow] file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium hover:bg-gray-50 focus:bg-gray-50 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]"
                accept="image/*"
                {...form.register(`products.${row.__index}.image`)}
              />
            );
          };
        }

        if (field === "availability") {
          columnDef.type = "boolean";
        }

        return columnDef;
      }) ?? [],
    [columnFieldArray.fields, form, categories]
  );

  const handleBatchProductsUpload = (values: BulkProductsUploadOutput) => {
    console.log("bulk product values", values);
    toast("Feature coming soon...", {
      className: "bg-purple-100 text-purple-700 border-purple-700 border",
    });
  };

  return (
    <div className="flex flex-col gap-4 h-full">
      <div>
        <h2 className="text-2xl font-bold">Bulk Product Upload</h2>
        <p className="text-sm bg-amber-100 border-amber-500 rounded-md p-4 w-fit">
          Note: Only the valid fields listed below will be considered..
        </p>
        <ul className="flex gap-1 text-sm mt-2">
          {Object.keys(
            bulkProductsUploadSchema.shape.products.unwrap().shape
          ).map((key) => {
            const isInTable = columnFieldArray.fields.find(
              (field) => field.value === key
            );
            return (
              <li
                key={key}
                className={classNames(
                  "p-1 border rounded-md",
                  isInTable
                    ? "bg-green-100 text-green-700 border-green-700 border"
                    : "bg-amber-100 text-amber-700 border-amber-700 border"
                )}
                title={isInTable ? "Already in table" : "Not in table"}
              >
                {key}
              </li>
            );
          })}
        </ul>
      </div>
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

      <div className="mt-auto flex gap-4 justify-end">
        <AddColumnButton columnFieldArray={columnFieldArray} />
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
            console.log("error validating bulk product: ", error);
          })}
          size="sm"
        >
          Upload Products
        </PrimaryButton>
      </div>
      {prettifiedFormErrors && (
        <>
          <pre className="mt-4 text-red-500">{prettifiedFormErrors}</pre>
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

const AddColumnButton = ({
  columnFieldArray,
}: {
  columnFieldArray: UseFieldArrayReturn<BulkProductsUploadInput>;
}) => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <PrimaryButton
        variant="transparent"
        size="sm"
        onClick={() => setOpen(true)}
      >
        <FaPlus />
        Add Column
      </PrimaryButton>
      <RenameColumnDialog
        open={open}
        onClose={() => setOpen(false)}
        onSave={(name) => {
          columnFieldArray.prepend({ value: stringToProperty(name) });
          setOpen(false);
        }}
      />
    </>
  );
};

function CustomColumnMenu({
  columnFieldArray,
  productFieldArray,
  colDef,
}: GridColumnMenuProps) {
  const [mode, setMode] = useState<"renaming" | "deleting" | null>(null);

  const currentFieldIndex = columnFieldArray.fields.findIndex(
    (field) => field.value === colDef.field
  );

  if (mode === "deleting") {
    return (
      <DeleteConfirmationModal
        isOpen={mode === "deleting"}
        onConfirm={() => {
          columnFieldArray.remove(currentFieldIndex);
          productFieldArray.replace(
            productFieldArray.fields.map((field) => {
              delete field[colDef.field as keyof typeof field];
              return field;
            })
          );
          setMode(null);
        }}
        title="Delete Column"
        description="Are you sure you want to delete this column? Column data will be lost"
      />
    );
  }

  if (mode === "renaming") {
    return (
      <RenameColumnDialog
        onClose={() => setMode(null)}
        onSave={(name) => {
          if (
            columnFieldArray.fields.find(
              (field) => field.value === stringToProperty(name)
            )
          ) {
            toast("Column name already exists", {
              className: "bg-amber-100 border-amber-700 text-amber-700",
              icon: <FaTriangleExclamation />,
            });
            return;
          }
          columnFieldArray.update(currentFieldIndex, {
            value: stringToProperty(name),
          });
          setMode(null);
        }}
        defaultValue={colDef.field}
      />
    );
  }

  return (
    <Fragment>
      <Stack px={0.5} py={0.5}>
        <MenuItem onClick={() => setMode("renaming")}>
          <ListItemIcon>
            <FaEdit />
          </ListItemIcon>
          <ListItemText>Rename Column</ListItemText>
        </MenuItem>
        <MenuItem
          onClick={() => setMode("deleting")}
          className="hover:bg-red-100 hover:text-red-500 [&_svg]:hover:fill-red-500"
        >
          <ListItemIcon>
            <FaTrash />
          </ListItemIcon>
          <ListItemText>Delete Column</ListItemText>
        </MenuItem>
      </Stack>
    </Fragment>
  );
}

const RenameColumnDialog = ({
  onSave,
  onClose,
  open = true,
  defaultValue,
}: {
  onSave: (name: string) => void;
  onClose: () => void;
  open?: boolean;
  defaultValue?: string;
}) => {
  const [name, setName] = useState(defaultValue || "");

  return (
    <Dialog open={open} onClose={onClose}>
      <DialogContent>
        <DialogTitle>Enter new column name</DialogTitle>
        <PrimaryInput
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter column name"
          defaultValue={defaultValue}
          autoFocus
        />
        <DialogActions>
          <PrimaryButton variant="transparent" onClick={onClose}>
            Cancel
          </PrimaryButton>
          <PrimaryButton onClick={() => onSave(name)}>Save</PrimaryButton>
        </DialogActions>
      </DialogContent>
    </Dialog>
  );
};
