"use client";

import { useState, useMemo } from "react";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { ColumnDef } from "@tanstack/react-table";
import { toast } from "sonner";
import {
  FaDownload,
  FaEllipsisVertical,
  FaPlus,
  FaRegEye,
  FaTrash,
} from "react-icons/fa6";
import { FaRegEdit, FaSearch } from "react-icons/fa";
import { DataTable, useDataTable } from "@/components/table/data-table";
import TransferLogDetailsDialog from "./TransferLogDetails";

// Mock data
const dummyData = [
  {
    id: "1",
    productName: "SmartOne X5 Pro – 128GB, 8GB RAM (Midnight Black)",
    productId: "#329348",
    quantity: 100,
    transferType: "Normal",
    transferredBy: "Watson Joyce",
    status: "Successful",
    dateNeeded: "2025-08-23T02:34:00",
  },
  {
    id: "2",
    productName: "SmartOne X5 Pro – 128GB, 8GB RAM (Midnight Black)",
    productId: "#329348",
    quantity: 100,
    transferType: "Reverse",
    transferredBy: "Admin",
    status: "Pending",
    dateNeeded: "2025-08-23T02:34:00",
  },
  {
    id: "3",
    productName: "SmartOne X5 Pro – 128GB, 8GB RAM (Midnight Black)",
    productId: "#329348",
    quantity: 100,
    transferType: "Normal",
    transferredBy: "System",
    status: "Failed",
    dateNeeded: "2025-08-23T02:34:00",
  },
  {
    id: "4",
    productName: "SmartOne X5 Pro – 128GB, 8GB RAM (Midnight Black)",
    productId: "#329348",
    quantity: 100,
    transferType: "Normal",
    transferredBy: "Watson Joyce",
    status: "Failed",
    dateNeeded: "2025-08-23T02:34:00",
  },
  {
    id: "5",
    productName: "SmartOne X5 Pro – 128GB, 8GB RAM (Midnight Black)",
    productId: "#329348",
    quantity: 100,
    transferType: "Normal",
    transferredBy: "System",
    status: "Successful",
    dateNeeded: "2025-08-23T02:34:00",
  },
];

type Transfer = (typeof dummyData)[number];

type TransferLogsDialogProps = React.ComponentProps<typeof Dialog>;

export function TransferLogsDialog({
  children,
  open,
  onOpenChange,
  ...props
}: TransferLogsDialogProps) {
  const [data, setData] = useState<Transfer[]>(dummyData);
  const [globalFilter, setGlobalFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [periodFilter, setPeriodFilter] = useState<string>("all");
  const [showAddForm, setShowAddForm] = useState(false);
  const [deleteTransferId, setDeleteTransferId] = useState<string | null>(null);

  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case "Successful":
        return "default";
      case "Pending":
        return "secondary";
      case "Failed":
        return "destructive";
      default:
        return "default";
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return (
      date.toLocaleDateString() +
      " " +
      date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    );
  };

  const columns = useMemo<ColumnDef<Transfer>[]>(
    () => [
      {
        id: "actions",
        cell: ({ row }) => (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm">
                <FaEllipsisVertical />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <TransferLogDetailsDialog>
                <DropdownMenuItem>
                  <FaRegEye />
                  View
                </DropdownMenuItem>
              </TransferLogDetailsDialog>
              <DropdownMenuItem className="text-destructive">
                <FaTrash />
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        ),
      },
      {
        accessorKey: "productName",
        header: "Product Name",
        cell: ({ row }) => (
          <div className="flex items-center space-x-3">
            <div className="flex h-10 w-10 items-center justify-center rounded bg-gray-100">
              <div className="h-6 w-6 rounded bg-gray-400"></div>
            </div>
            <div>
              <div className="font-medium">{row.original.productName}</div>
              <div className="text-sm text-muted-foreground">
                {row.original.productId}
              </div>
            </div>
          </div>
        ),
      },
      {
        accessorKey: "quantity",
        header: "Quantity",
        cell: (info) => info.getValue(),
      },
      {
        accessorKey: "transferType",
        header: "Transfer Type",
        cell: (info) => info.getValue(),
      },

      {
        accessorKey: "transferredBy",
        header: "Transferred By",
        cell: (info) => info.getValue(),
      },
      {
        accessorKey: "status",
        header: "Status",
        cell: (info) => (
          <Badge variant={getStatusBadgeVariant(info.getValue() as string)}>
            {info.getValue() as string}
          </Badge>
        ),
      },
      {
        accessorKey: "dateNeeded",
        header: "Date Needed",
        cell: (info) => formatDate(info.getValue() as string),
      },
    ],
    [],
  );

  const table = useDataTable({
    data,
    columns,
    // getPaginationRowModel: getPaginationRowModel(),
    // initialState: {
    //   pagination: {
    //     pageSize: 10,
    //   },
    // },
  });

  const handleExport = () => {
    const csvContent = [
      [
        "Product Name",
        "Product ID",
        "Quantity",
        "Transfer Type",
        "Transferred By",
        "Status",
        "Date Needed",
      ],
      ...data.map((item) => [
        item.productName,
        item.productId,
        item.quantity.toString(),
        item.transferType,
        item.transferredBy,
        item.status,
        formatDate(item.dateNeeded),
      ]),
    ]
      .map((row) => row.join(","))
      .join("\n");

    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "transfer-logs.csv";
    a.click();
    window.URL.revokeObjectURL(url);

    toast("Export Complete", {
      description: "Transfer logs have been exported successfully.",
    });
  };

  return (
    <>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogTrigger asChild>{children}</DialogTrigger>
        <DialogContent className="max-w-[100vw] sm:max-w-screen-lg">
          <DialogHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
            <DialogTitle className="text-2xl font-semibold">
              Transfer Logs
            </DialogTitle>
          </DialogHeader>

          <div className="flex flex-1 flex-col space-y-4 overflow-hidden">
            {/* Controls */}
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
              <Button onClick={handleExport} variant="outline" size="sm">
                <FaDownload />
                Export all Logs
              </Button>

              <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row">
                <Input
                  placeholder="Search product by name or ID"
                  value={globalFilter}
                  onChange={(e) => setGlobalFilter(e.target.value)}
                  icon={FaSearch}
                  className="grow"
                />
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-full sm:w-32">
                    <SelectValue placeholder="Filter By" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="Successful">Successful</SelectItem>
                    <SelectItem value="Pending">Pending</SelectItem>
                    <SelectItem value="Failed">Failed</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={periodFilter} onValueChange={setPeriodFilter}>
                  <SelectTrigger className="w-full sm:w-32">
                    <SelectValue placeholder="Select period" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Time</SelectItem>
                    <SelectItem value="today">Today</SelectItem>
                    <SelectItem value="week">This Week</SelectItem>
                    <SelectItem value="month">This Month</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Stats */}
            <div className="flex items-center space-x-4">
              <div>
                <span className="text-sm text-muted-foreground">
                  Total Transfers:
                </span>
                <span className="ml-2 text-2xl font-bold text-green-600">
                  {data.length.toLocaleString()}
                </span>
              </div>
            </div>

            {/* Table */}
            <div className="flex-1 overflow-auto rounded-md border">
              <DataTable table={table} />
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-between space-x-2 py-4">
              <div className="text-sm text-muted-foreground">
                Showing{" "}
                {table.getState().pagination.pageIndex *
                  table.getState().pagination.pageSize +
                  1}{" "}
                to{" "}
                {Math.min(
                  (table.getState().pagination.pageIndex + 1) *
                    table.getState().pagination.pageSize,
                  table.getFilteredRowModel().rows.length,
                )}{" "}
                of {table.getFilteredRowModel().rows.length} entries
              </div>
              <div className="space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => table.previousPage()}
                  disabled={!table.getCanPreviousPage()}
                >
                  Previous
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => table.nextPage()}
                  disabled={!table.getCanNextPage()}
                >
                  Next
                </Button>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <AlertDialog
        open={!!deleteTransferId}
        onOpenChange={() => setDeleteTransferId(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the
              transfer log.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
