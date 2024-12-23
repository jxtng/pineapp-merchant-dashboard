import Table from '@/src/components/table/Table';
import { useGetInventories } from '@/src/hooks/dashboardQueries/inventoryQueries';
import { classNames } from '@/src/utils/function';
import { useState } from 'react';

const MerchantInventoryList = ({
  setView,
  isMainView,
}: {
  isMainView?: boolean;
  setView: (x: string) => void;
}) => {
  const [page, setPage] = useState(0);
  const allInventories = useGetInventories(page + 1);
  // console.log({ allInventories });
  const productColumns = [
    {
      Header: 'SN',
      accessor: '_id',
      Cell: (row: any) => (
        <span className="truncate max-w-16 inline-block">{row?._id}</span>
      ),
    },
    {
      Header: 'Product Category',
      accessor: 'productCategory',
      Cell: (row: any) => (
        <span className="text-light-green font-bold">
          {row?.category?.map((item: any) => item.name)?.join(', ')}
        </span>
      ),
    },
    {
      Header: 'Product Name',
      accessor: 'productName',
      Cell: (row: any) => <span className="font-bold">{row.name}</span>,
    },
    {
      Header: 'Price(₦)',
      accessor: 'Price',
      Cell: (row: any) => (
        <span className="text-[#344BFD] font-bold">{row.price}</span>
      ),
    },
    {
      Header: 'Stock Quantity(pcs)',
      accessor: 'stockQuantity',
      Cell: (row: any) => (
        <span className="text-light-green font-bold">{row.inventory}</span>
      ),
    },
    {
      Header: 'Stock Availability',
      accessor: 'availability',
      Cell: (row: any) => (
        <span
          className={classNames(
            row?.availability ? 'text-light-green' : 'text-[#D0342C]',
            'font-bold'
          )}
        >
          {row.availability ? 'In stock' : 'Out of stock'}
        </span>
      ),
    },
  ];
  return (
    <section className="mt-10 mb-6">
      <div className="flex justify-between items-center">
        <h3 className="text-xl xxl:text-2xl font-medium">Inventory Details</h3>
        {!isMainView && (
          <button
            onClick={() => setView('inventory')}
            className="text-green cursor-pointer max-md:text-xs hover:text-green/50 ml-auto"
          >
            View More &gt;&gt;&gt;
          </button>
        )}
      </div>

      <Table
        headerClasses="bg-[#D0342C] text-white"
        columns={productColumns}
        data={
          isMainView
            ? allInventories?.data?.inventory
            : allInventories?.data?.inventory?.slice(0, 5)
        }
        page={page}
        setPage={setPage}
        totalPages={
          Math.ceil(
            allInventories?.data?.meta?.total /
              allInventories?.data?.meta?.limit
          ) ?? 0
        }
        loading={allInventories?.isLoading}
      />
    </section>
  );
};

export default MerchantInventoryList;
