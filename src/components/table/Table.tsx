import type React from "react";
import { useState } from "react";
import TCell from "./TCell";
import Thead from "./Thead";
import LegacySpinner from "../spinner";
import Empty from "../Empty";
import { isEmpty } from "lodash";
import { Pagination } from "@mui/material";

interface Column {
  Header: string;
  accessor: string;
  Cell?: (row: any) => React.ReactNode;
}

interface TableProps {
  columns: Column[];
  data: any[];
  selectableRows?: boolean;
  handleRowSelect?: (selectedRows: any[]) => void;
  tableClasses?: string;
  headerClasses?: string;
  tbodyClasses?: string;
  table_topMargin?: string;
  totalPages?: number;
  page?: number;
  setPage?: (page: number) => void;
  loading?: boolean;
}

const getNestedValue = (obj: any, path: string) => {
  return path.split(".").reduce((value, key) => value?.[key], obj);
};

const Table: React.FC<TableProps> = ({
  columns,
  data,
  selectableRows = false,
  handleRowSelect,
  tbodyClasses,
  headerClasses = "bg-primary text-white",
  tableClasses,
  table_topMargin,

  totalPages = 0,
  page = 0,
  setPage,

  loading,
}) => {
  const [selectedRows, setSelectedRows] = useState<number[]>([]);

  const handleSelectRow = (index: number) => {
    const isSelected = selectedRows.includes(index);
    const updatedRows = isSelected
      ? selectedRows.filter((rowIndex) => rowIndex !== index)
      : [...selectedRows, index];

    setSelectedRows(updatedRows);

    if (handleRowSelect) {
      handleRowSelect(updatedRows.map((i) => data[i]));
    }
  };

  return (
    <>
      <div className={`${table_topMargin ?? "mt-8"} flow-root w-full`}>
        <div className="no-scrollbar overflow-auto sm:rounded-t-lg">
          <table
            className={`min-w-full rounded-xl border ${tableClasses ?? ""}`}
          >
            <thead className={`${headerClasses} border-b`}>
              <tr>
                {selectableRows && (
                  <Thead>
                    <input
                      aria-label="Select all rows"
                      type="checkbox"
                      onChange={(e) => {
                        const allRowsSelected = e.target.checked;
                        const allIndexes = allRowsSelected
                          ? data?.map((_, index) => index)
                          : [];
                        setSelectedRows(allIndexes);
                        if (handleRowSelect) {
                          handleRowSelect(allIndexes?.map((i) => data[i]));
                        }
                      }}
                    />
                  </Thead>
                )}

                {columns?.map((column) => (
                  <Thead key={column.accessor}>{column.Header}</Thead>
                ))}
              </tr>
            </thead>

            {loading ? (
              <tbody>
                <tr>
                  <td colSpan={columns?.length}>
                    <div className="relative mx-auto w-full py-20">
                      <LegacySpinner />
                    </div>
                  </td>
                </tr>
              </tbody>
            ) : isEmpty(data) ? (
              <tbody>
                <tr>
                  <td colSpan={columns?.length}>
                    <Empty />
                  </td>
                </tr>
              </tbody>
            ) : (
              <tbody className={`${tbodyClasses ?? "divide-y bg-white"}`}>
                {data?.map((row, rowIndex) => (
                  <tr
                    key={rowIndex}
                    className={`border-b ${
                      rowIndex === 0
                        ? "border-primary/10 bg-green-50/50"
                        : rowIndex % 2 === 0
                          ? "border-white/40 bg-green-50/50"
                          : "mt-10 border-primary/10 bg-white/5"
                    }`}
                  >
                    {selectableRows && (
                      <TCell>
                        <input
                          type="checkbox"
                          checked={selectedRows.includes(rowIndex)}
                          onChange={() => handleSelectRow(rowIndex)}
                          aria-label="Select this row"
                        />
                      </TCell>
                    )}

                    {columns?.map((column) => (
                      <TCell key={column.accessor}>
                        {column?.Cell
                          ? column.Cell(row)
                          : getNestedValue(row, column.accessor)}
                      </TCell>
                    ))}
                  </tr>
                ))}
              </tbody>
            )}
          </table>
        </div>
      </div>
      {data?.length > 0 && totalPages > 1 && (
        <Pagination
          className="mx-auto my-4 w-fit"
          page={page ?? 1}
          count={totalPages}
          onChange={(_, page) => setPage?.(page)}
        />
      )}
    </>
  );
};

export default Table;
