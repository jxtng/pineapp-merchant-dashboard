import { CellContext, ColumnDef } from "@tanstack/react-table";
import { TableAction } from "./table-action";
import { ActionItem } from "./table-action";

type ActionColumnProps<TData> = Omit<ColumnDef<TData>, "header" | "cell"> & {
  actionItems: ActionItem<TData>[];
};

export const snColumn = <TData,>() => ({
  header: "SN",
  cell: ({ row }: CellContext<TData, unknown>) => (
    <div className="text-center">{row.index + 1}</div>
  ),
});

export const sameKeyColumn = <TData,>(
  key: string,
  cellFormatter?: (info: CellContext<TData, unknown>) => React.ReactNode,
) => ({
  header: key
    .split(/(?<=[a-z])(?=[A-Z])/g)
    .map((word) => word[0].toUpperCase() + word.slice(1).toLowerCase())
    .join(" ")
    .replaceAll("Id", "ID"),
  accessorKey: key,
  cell: (info: CellContext<TData, unknown>) =>
    cellFormatter ? cellFormatter(info) : info.getValue(),
});

export const actionColumn = <TData,>({
  actionItems,
  ...props
}: ActionColumnProps<TData>) => ({
  header: "Action",
  cell: ({ row }: CellContext<TData, unknown>) => (
    <TableAction actionItems={actionItems} row={row} />
  ),
  ...props,
});

export function numberFormatter<T>(info: CellContext<T, unknown>) {
  return Number(info.getValue()).toLocaleString();
}

export function currencyFormatter<T>(info: CellContext<T, unknown>) {
  return "₦ " + Number(info.getValue()).toLocaleString();
}
