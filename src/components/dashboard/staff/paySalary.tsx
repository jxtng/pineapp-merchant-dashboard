import Table from '@/src/components/table/Table';

import Image from 'next/image';
import staffImg from '@/src/assets/staff.png';
import { useState } from 'react';
import Modal, { useModal } from '@/src/components/modals/modal';
import SuccessBox from './SuccessBox';

const PaySalaryTable = ({
  data,
  setData,
  successText,
  setSuccessText,
}: {
  data: any;
  setData: (x: any) => void;
  successText: string;
  setSuccessText: (x: string) => void;
}) => {
  const { openModal, closeModal } = useModal();

  const handleRowSelect = (selectedRows: any[]) => {
    console.log('Selected rows:', selectedRows);
  };
  const handlePay = (row: any) => {
    const newData = data.filter((item: any) => item.id !== row.id);
    setData([...newData, { ...row, paymentStatus: 'paid' }]);
    setSuccessText(
      `Salary Payment Have been made Staff Id: ${row.id} ${row.name}, a sum of ${row.salary}`
    );
    openModal();
  };

  const handleClose = () => {
    closeModal();
    setSuccessText('');
  };
  const columns = [
    {
      Header: 'ID',
      accessor: 'id',
      Cell: (row: any) => <span>#{row.id}</span>,
    },
    {
      Header: 'Name',
      accessor: 'name',
      Cell: (row: any) => (
        <div className="flex gap-2 items-center">
          <div className="h-[1.6875rem] w-[1.6875rem] rounded-[50%] border-[1.5px] border-[#333333] overflow-hidden">
            <Image
              src={staffImg}
              alt="Profile"
              className="object-cover h-full w-auto"
            />
          </div>
          <div>
            <p>{row.name}</p>
            <p className="text-xs text-[#6E4C31]">{row.position}</p>
          </div>
        </div>
      ),
    },
    {
      Header: 'Email',
      accessor: 'email',
    },
    {
      Header: 'Phone',
      accessor: 'phone',
    },
    {
      Header: 'Salary',
      accessor: 'salary',
    },
    {
      Header: 'Status',
      accessor: 'status',
      Cell: (row: any) => (
        <div className="text-center">
          {row.paymentStatus === 'paid' ? (
            <span className="text-[#008B4D]">{row.paymentStatus}</span>
          ) : (
            <button
              onClick={() => handlePay(row)}
              className="bg-[#008B4D] h-[1.9375rem] rounded text-white py-1 px-[1.625rem] w-full"
            >
              Pay
            </button>
          )}
        </div>
      ),
    },
  ];
  return (
    <div>
      <Table
        headerClasses={'bg-transparent text-black'}
        columns={columns}
        data={data}
        selectableRows
        handleRowSelect={handleRowSelect}
      />
      <Modal onClose={handleClose}>
        <SuccessBox closeModal={handleClose} text={successText} />
      </Modal>
    </div>
  );
};

export default PaySalaryTable;
