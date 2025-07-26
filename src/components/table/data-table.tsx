"use client";
import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getSortedRowModel,
  TableOptions,
  useReactTable,
} from "@tanstack/react-table";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { cn } from "@/lib/utils";
import React, { useState } from "react";
import { Spinner } from "../ui/spinner";
import { FaArrowDown, FaArrowsUpDown, FaArrowUp } from "react-icons/fa6";
import { TablePagination } from "./table-pagination";

interface DataTableProps<TData> {
  table: ReturnType<typeof useDataTable<TData>>;
  classes?: {
    [key: string]: string;
  };
  caption?: string;
  isLoading?: boolean;
  error?: string;

  // Pagination
  page?: number;
  pageSize?: number;
  setPage?: (page: number) => void;
}

// const getCommonPinningStyles = (column, isHeader) => {
//   const isPinned = column.getIsPinned();
//   const isLastLeftPinnedColumn =
//     isPinned === "left" && column.getIsLastColumn("left");
//   const isFirstRightPinnedColumn =
//     isPinned === "right" && column.getIsFirstColumn("right");

//   return {
//     boxShadow: isLastLeftPinnedColumn
//       ? "-4px 0 4px -4px white inset"
//       : isFirstRightPinnedColumn
//       ? "4px 0 4px -4px white inset"
//       : undefined,
//     left: isPinned === "left" ? `${column.getStart("left")}px` : undefined,
//     right: isPinned === "right" ? `${column.getAfter("right")}px` : undefined,
//     opacity: isPinned ? 0.95 : 1,
//     position: isPinned ? "sticky" : "relative",
//     width: column.getSize(),
//     zIndex: isPinned ? 1 : 0,
//     backgroundColor: isPinned && !isHeader ? "hsl(var(--muted))" : "inherit",
//   };
// };

export function useDataTable<TData>(
  options: Omit<TableOptions<TData>, "getCoreRowModel">,
) {
  const table = useReactTable({
    ...options,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });

  return table;
}

export function DataTable<TData>({
  table,
  classes = {},
  isLoading,
  error,
  caption,
  page = 1,
  pageSize = 1,
  setPage,
}: DataTableProps<TData>) {
  if (isLoading) {
    return (
      <div
        className={cn(
          "flex h-48 w-full items-center justify-center rounded-lg bg-muted",
          !error && "animate-pulse",
        )}
      >
        <div className="flex items-center gap-4">
          Loading Table Data
          <Spinner size="sm" />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div
        className={cn(
          "flex h-48 w-full items-center justify-center rounded-lg bg-muted",
          !error && "animate-pulse",
        )}
      >
        <div className="error">
          Error loading table data. Please refresh the page to try again
        </div>
      </div>
    );
  }

  return (
    <div className={cn("space-y-2", classes.main)}>
      <Table className={cn(classes.table)}>
        {caption && (
          <caption className={cn(classes.caption)}>{caption}</caption>
        )}
        <TableHeader className={cn(classes.thead)}>
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow key={headerGroup.id} className={classes.trh}>
              {headerGroup.headers.map((header) => {
                const isSortable = header.column.getCanSort();

                return (
                  <TableHead
                    key={header.id}
                    className={cn(
                      "h-14 border-r border-b border-b-neutral-500 p-2 align-middle font-semibold text-foreground capitalize first:pl-4 last:border-r-0 last:pr-4 hover:bg-neutral-200",
                      isSortable && "cursor-pointer select-none",
                      "border-transparent bg-primary text-primary-foreground first:rounded-tl-lg last:rounded-tr-lg hover:bg-primary/80", // This classes give the table it's primary color theme
                      classes.th,
                    )}
                    // style={{ ...getCommonPinningStyles(header.column, true) }}
                    onClick={() => {
                      if (!isSortable) return;
                      if (header.column.getIsSorted() === "desc") {
                        header.column.clearSorting();
                      } else {
                        header.column.toggleSorting();
                      }
                    }}
                  >
                    <div className="flex items-center gap-2">
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext(),
                          )}
                      {isSortable &&
                        (header.column.getIsSorted() === "asc" ? (
                          <FaArrowUp className="inline size-4 shrink-0" />
                        ) : header.column.getIsSorted() === "desc" ? (
                          <FaArrowDown className="inline size-4 shrink-0" />
                        ) : (
                          <FaArrowsUpDown className="inline size-4 shrink-0" />
                        ))}
                    </div>
                  </TableHead>
                );
              })}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody>
          {table.getRowModel().rows?.map((row) => (
            <TableRow
              key={row.id}
              className={cn(
                "h-10 p-2 align-middle hover:bg-neutral-200",
                classes.tr,
              )}
            >
              {row.getVisibleCells().map((cell) => (
                <TableCell
                  key={cell.id}
                  className={cn("border-r last:border-r-0", classes.td)}
                  // style={{ ...getCommonPinningStyles(cell.column) }}
                >
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
      {table.getRowModel().rows?.length === 0 && (
        <div
          className={cn(
            "flex h-32 items-center justify-center rounded-lg bg-muted",
            "sticky inset-0",
          )}
        >
          <div className="no-result">No result</div>
        </div>
      )}
      {pageSize > 1 && (
        <TablePagination page={page} pageSize={pageSize} setPage={setPage} />
      )}
    </div>
  );
}
