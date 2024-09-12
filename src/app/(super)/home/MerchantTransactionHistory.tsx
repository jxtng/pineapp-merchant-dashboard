import Table from '@/src/components/table/Table';
import { stores } from '@/src/utils/mockdata';
import { useState } from 'react';

const MerchantTransactionHistory = ({
  setView,
  isMainView,
}: {
  isMainView?: boolean;
  setView: (x: string) => void;
}) => {
  const [page, setPage] = useState(0);
  const columns = [
    {
      Header: 'SN',
      accessor: 'sn',
      Cell: (row: any) => <span>{row.id}</span>,
    },
    {
      Header: 'Merchant Name',
      accessor: 'name',
    },
    {
      Header: 'Merchant Category',
      accessor: 'category',
      Cell: (row: any) => (
        <span className="text-light-green font-bold">{row.category}</span>
      ),
    },
    {
      Header: 'EoD Swipe(₦)',
      accessor: 'eod',
      Cell: (row: any) => (
        <span className="text-[#344BFD] font-bold">{row.eod}</span>
      ),
    },
    {
      Header: 'EoW Swipe(₦)',
      accessor: 'eow',
      Cell: (row: any) => (
        <span className="text-light-green font-bold">{row.eow}</span>
      ),
    },
    {
      Header: 'C-TTIN ID',
      accessor: 'tin',
      Cell: (row: any) => <span className="font-bold">{row.tin}</span>,
    },
  ];
  return (
    <section className="mt-10 mb-6">
      <div className="flex justify-between items-center">
        <h3 className="text-xl xxl:text-2xl font-medium">
          Transaction History
        </h3>
        {!isMainView && (
          <button
            onClick={() => setView('transaction')}
            className="text-green cursor-pointer max-md:text-xs hover:text-green/50 ml-auto"
          >
            View More &gt;&gt;&gt;
          </button>
        )}
      </div>

      <Table
        columns={columns}
        data={isMainView ? stores : stores?.slice(0, 5)}
        page={page}
        setPage={setPage}
        totalPages={1}
      />
    </section>
  );
};

export default MerchantTransactionHistory;
