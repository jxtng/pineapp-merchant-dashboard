import { GridColumnMenuProps } from "@mui/x-data-grid";
import {
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  ListItemIcon,
  ListItemText,
  MenuItem,
  Stack,
} from "@mui/material";
import { FaEdit } from "react-icons/fa";
import { PrimaryInput } from "../../inputs/input";
import DeleteConfirmationModal from "../../modals/DeleteConfirmationModal";
import { BulkProductsUploadInput } from "@/features/products/product.schema";
import { PrimaryButton } from "../../button/button";
import { Fragment, useState } from "react";
import { stringToProperty } from "@/lib/utils";
import { FaPlus, FaTrash, FaTriangleExclamation } from "react-icons/fa6";
import toast from "react-hot-toast";
import { UseFieldArrayReturn } from "react-hook-form";
import { RxArrowRight } from "react-icons/rx";
import { getProductDefaultValues } from "@/features/products/product.schema";

const getColumnDefaultValue = (field: string) => {
  const defaultValues = {
    ...getProductDefaultValues(),
    category: "",
    subcategory: "",
  };
  return defaultValues[field as keyof typeof defaultValues] || "";
};

export const AddColumnButton = ({
  columnFieldArray,
  productFieldArray,
}: {
  columnFieldArray: UseFieldArrayReturn<BulkProductsUploadInput>;
  productFieldArray: UseFieldArrayReturn<BulkProductsUploadInput, "products">;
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
      <ColumnNameDialog
        open={open}
        onClose={() => setOpen(false)}
        onSave={(name) => {
          const columnName = stringToProperty(name);
          columnFieldArray.prepend({ value: columnName });
          productFieldArray.replace(
            productFieldArray.fields.map((product) => ({
              ...product,
              [columnName]:
                product[columnName] ?? getColumnDefaultValue(columnName),
            })),
          );
          setOpen(false);
        }}
      />
    </>
  );
};

export const CustomColumnMenu = ({
  columnFieldArray,
  productFieldArray,
  colDef,
}: GridColumnMenuProps) => {
  const [mode, setMode] = useState<
    "renaming" | "deleting" | "insertLeft" | null
  >(null);

  const currentFieldIndex = columnFieldArray.fields.findIndex(
    (field) => field.value === colDef.field,
  );
  const currentFieldName = colDef.field;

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
            }),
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
      <ColumnNameDialog
        onClose={() => setMode(null)}
        onSave={(name) => {
          if (
            columnFieldArray.fields.find(
              (field) => field.value === stringToProperty(name),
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
          productFieldArray.replace(
            productFieldArray.fields.map((product) => {
              const newColumn = stringToProperty(name);
              product[newColumn] =
                product[currentFieldName] ?? getColumnDefaultValue(newColumn);
              delete product[currentFieldName];
              return product;
            }),
          );
          setMode(null);
        }}
        defaultValue={colDef.field}
      />
    );
  }

  if (mode === "insertLeft") {
    return (
      <ColumnNameDialog
        onClose={() => setMode(null)}
        onSave={(_name) => {
          const name = stringToProperty(_name);
          if (columnFieldArray.fields.find((field) => field.value === name)) {
            toast("Column name already exists", {
              className: "bg-amber-100 border-amber-700 text-amber-700",
              icon: <FaTriangleExclamation />,
            });
            return;
          }
          columnFieldArray.insert(currentFieldIndex + 1, {
            value: name,
          });
          productFieldArray.replace(
            productFieldArray.fields.map((product) => ({
              ...product,
              [name]: product[name] ?? getColumnDefaultValue(name),
            })),
          );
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
        <MenuItem onClick={() => setMode("insertLeft")}>
          <ListItemIcon>
            <RxArrowRight />
          </ListItemIcon>
          <ListItemText>Insert Column to Right</ListItemText>
        </MenuItem>
      </Stack>
    </Fragment>
  );
};

const ColumnNameDialog = ({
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
