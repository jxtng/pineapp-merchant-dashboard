import Table from "@/src/components/table/Table";

import Image from "next/image";
import Modal, { useModal } from "@/src/components/modals/modal";
import SuccessBox from "./SuccessBox";
import { addCommasToNumber, isPaymentMonthGreater } from "@/src/utils/function";
import useStaff from "@/src/hooks/dashboardQueries/staffQueries";
import { useState } from "react";
import Spinner from "../../spinner";

const PaySalaryTable = ({
  data,
  successText,
  setSuccessText,
  setPage,
  page,
  totalPages,
}: {
  data: any;
  successText: string;
  setSuccessText: (x: string) => void;
  setPage: (x: number) => void;
  page: number;
  totalPages: number;
}) => {
  const { isOpen, openModal, closeModal } = useModal();
  const [selected, setSelected] = useState<Record<string, any> | null>(null);
  const { payStaff } = useStaff();
  const handleRowSelect = (selectedRows: any[]) => {
    console.log("Selected rows:", selectedRows);
  };

  const handlePay = async (row: any) => {
    setSelected(row);
    payStaff.mutateAsync({ staffId: row._id, salary: row.salary });
  };

  if (payStaff.isSuccess) {
    openModal();

    setSuccessText(
      `Salary Payment Have been made Staff Id: ${selected?._id} ${
        selected?.user.name
      }, a sum of #${addCommasToNumber(selected?.salary)}`
    );
  }

  const handleClose = () => {
    closeModal();
    setSuccessText("");
    payStaff.reset();
  };

  const columns = [
    {
      Header: "ID",
      accessor: "_id",
      Cell: (row: any) => (
        <span className="truncate max-w-16 inline-block">#{row._id}</span>
      ),
    },
    {
      Header: "Name",
      accessor: "name",
      Cell: (row: any) => (
        <div className="flex gap-2 items-center">
          <div className="h-[1.6875rem] w-[1.6875rem] rounded-[50%] border-[1.5px] border-neutral-800 overflow-hidden">
            <Image
              src={row.user.image}
              alt="Profile"
              width={27}
              height={27}
              className="object-cover h-full w-auto mx-auto"
            />
          </div>
          <div>
            <p>{row.user.name}</p>
            <p className="text-xs text-[#6E4C31] lowercase">{row?.role}</p>
          </div>
        </div>
      ),
    },
    {
      Header: "Email",
      accessor: "user.email",
    },
    {
      Header: "Phone",
      accessor: "user.phone_number",
    },
    {
      Header: "Salary",
      accessor: "salary",
      Cell: (row: any) => {
        const salary = row.salary;
        const totalSalary =
          typeof salary === "object"
            ? (salary.basic || 0) +
              (salary.allowances || 0) -
              (salary.deductions || 0) -
              (salary.paye || 0)
            : salary;
        return <span>₦{addCommasToNumber(totalSalary)}</span>;
      },
    },
    {
      Header: "Status",
      accessor: "status",
      Cell: (row: any) => {
        return (
          <div className="text-center">
            {selected?._id === row?._id && payStaff.isPending ? (
              <Spinner />
            ) : isPaymentMonthGreater(row) ? (
              <span className="text-primary">Paid</span>
            ) : (
              <button
                type="button"
                onClick={() => handlePay(row)}
                className="bg-primary h-[1.9375rem] rounded text-white py-1 px-[1.625rem] w-full"
              >
                Pay
              </button>
            )}
          </div>
        );
      },
    },
  ];
  return (
    <div>
      <Table
        headerClasses={"bg-transparent text-neutral-800"}
        columns={columns}
        data={data}
        selectableRows
        handleRowSelect={handleRowSelect}
      />

      <Modal isOpen={isOpen} onClose={handleClose}>
        <SuccessBox closeModal={handleClose} text={successText} />
      </Modal>
    </div>
  );
};

export default PaySalaryTable;
