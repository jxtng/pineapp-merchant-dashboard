import { ReactNode } from "react";

const Table = ({
  headerClasses = "bg-green text-white",
  headColumns,
  rows,
}: {
  headerClasses?: string;
  headColumns: ReactNode;
  rows: ReactNode;
}) => {
  return (
    <div className="mt-8 w-full flow-root">
      <div className="md:overflow-hidden overflow-scroll shadow ring-1 ring-black ring-opacity-5 sm:rounded-t-lg">
        <table className="min-w-full divide-y divide-gray-300">
          <thead className={headerClasses}>
            <tr>{headColumns}</tr>
          </thead>
          <tbody className="divide-y divide-green/[44%] bg-white border border-green/[44%]">
            {rows}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Table;
