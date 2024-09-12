import React, { useState } from 'react';
import TCell from './TCell';
import Thead from './Thead';
import Pagination from './Pagination';
import Spinner from '../spinner';
import Empty from '../Empty';
import { isEmpty } from 'lodash';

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
  setPage?: (x: number) => void;
  loading?: boolean;
}
const getNestedValue = (obj: any, path: string) => {
  return path.split('.').reduce((value, key) => value?.[key], obj);
};

const Table: React.FC<TableProps> = ({
  columns,
  data,
  selectableRows = false,
  handleRowSelect,
  tbodyClasses,
  headerClasses = 'bg-green text-white',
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
      <div className={`${table_topMargin ?? 'mt-8 '} w-full flow-root`}>
        <div className="overflow-auto no-scrollbar shadow sm:rounded-t-lg">
          <table
            className={`min-w-full  ${
              tableClasses ?? 'divide-y divide-gray-300'
            } `}
          >
            <thead className={headerClasses}>
              <tr>
                {selectableRows && (
                  <Thead>
                    <input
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
                  <Thead
                    key={column.accessor}
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    {column.Header}
                  </Thead>
                ))}
              </tr>
            </thead>
            {loading ? (
              <tbody>
                <tr>
                  <td colSpan={columns?.length}>
                    <div className="w-full relative mx-auto mt-10">
                      <Spinner />
                    </div>
                  </td>
                </tr>
              </tbody>
            ) : isEmpty(data) ? (
              <tbody>
                <tr>
                  <td colSpan={columns?.length}>
                    <div className="w-full relative mx-auto mt-10">
                      <Empty />
                    </div>
                  </td>
                </tr>
              </tbody>
            ) : (
              <tbody
                className={`${
                  tbodyClasses ?? 'divide-y  bg-white border border-green/[44%]'
                }`}
              >
                {data?.map((row, rowIndex) => (
                  <tr
                    key={rowIndex}
                    className={
                      rowIndex % 2 === 0
                        ? 'bg-[#008B4D]/[4%] border-[#008B4D]/[40%] border-b-[1px]'
                        : 'border-b-[1px] mt-[40px] border-[#F99C32]/[40%] bg-[#F99C32]/[4%]'
                    }
                  >
                    {selectableRows && (
                      <TCell>
                        <input
                          type="checkbox"
                          checked={selectedRows.includes(rowIndex)}
                          onChange={() => handleSelectRow(rowIndex)}
                        />
                      </TCell>
                    )}
                    {columns?.map((column) => (
                      <TCell
                        key={column.accessor}
                        className="px-6 py-4 text-sm whitespace-nowrap"
                      >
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
      {totalPages > 1 && ((data?.length >= 20 && page === 0) || page > 0) && (
        <Pagination page={page} setPage={setPage} totalPages={totalPages} />
      )}
    </>
  );
};

export default Table;
