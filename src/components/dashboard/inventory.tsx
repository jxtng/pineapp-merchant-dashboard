'use client';
import Table from '@/src/components/table/Table';

import Image from 'next/image';
import { useState } from 'react';
import { FaPen, FaTrash } from 'react-icons/fa';
import { StockMangerLayout } from '../layouts/stockManagerLayout';
import { useGetInventories } from '@/src/hooks/dashboardQueries/inventoryQueries';
type Props = {};

function Inventory({}: Props) {
  const [page, setPage] = useState(0);
  const allInventories = useGetInventories(page + 1);
  const products = allInventories?.data?.inventory;
  // console.log(allProducts?.data?.products);
  const [filterOption, setFilterOption] = useState('All');
  const [searchKeyword, setSearchKeyword] = useState('');
  const filteredProducts = products?.filter((list: any) => {
    const matchesStatus =
      filterOption === 'All' ||
      filterOption === '' ||
      list.status === filterOption;

    const matchesSearch =
      list?.name?.toLowerCase().includes(searchKeyword.toLowerCase()) ||
      list?.order?.some((item: any) =>
        item.item.toLowerCase().includes(searchKeyword.toLowerCase())
      );

    return matchesStatus && matchesSearch;
  });

  const inventoryTabs = ['All', 'Food & Breverages', 'Linens'];
  const theader = [
    {
      Header: 'Product',
      accessor: 'image',
      Cell: (row: any) => {
        return (
          <Image
            src={row.image}
            alt="Profile"
            width={27}
            height={27}
            className="object-cover "
          />
        );
      },
    },
    {
      Header: 'Product Name',
      accessor: 'name',
      Cell: (row: any) => (
        <>
          <p className=" font-[700] ">{row.name}</p>
          <p className=" font-[300] ">{row.description}</p>
        </>
      ),
    },
    {
      Header: 'Item Id',
      accessor: 'id',
      Cell: (row: any) => <p className=" font-[400] ">#{row.id}</p>,
    },
    {
      Header: 'Stock',
      accessor: '',
      Cell: (row: any) => <p className=" font-[400] ">{row.stock} In Stock</p>,
    },
    {
      Header: 'Category',
      accessor: 'category',
      Cell: (row: any) => (
        <p className=" font-[400] ">
          {row?.category?.map((item: any) => item.name)?.join(', ')}
        </p>
      ),
    },
    { Header: 'Unit Price', accessor: 'price' },
    {
      Header: 'Expected Revenue',
      accessor: '',
      Cell: (row: any) => <p className=" font-[400]">#{row.revenue}</p>,
    },
    {
      Header: 'Availability',
      accessor: 'availability',
      Cell: (row: any) => (
        <>
          {row.availability ? (
            <p className=" text-[#008B4D] font-[400] ">In Stock</p>
          ) : (
            <p className=" text-red-500 font-[400] ">Out of Stock</p>
          )}{' '}
        </>
      ),
    },
    {
      Header: '',
      accessor: '',
      Cell: (row: any) => (
        <div className="flex gap-4">
          <button>
            <FaPen />
          </button>
          <button>
            <FaTrash color="#E70000" />
          </button>
        </div>
      ),
    },
  ];
  const handleRowSelect = (selectedRows: any[]) => {
    console.log('Selected rows:', selectedRows);
  };
  return (
    <div>
      <StockMangerLayout
        setFilterOption={setFilterOption}
        setSearchKeyword={setSearchKeyword}
        filterOption={filterOption}
        total={products?.length}
      >
        <div>
          <Table
            headerClasses={'bg-transparent text-black'}
            columns={theader}
            data={filteredProducts}
            selectableRows
            handleRowSelect={handleRowSelect}
          />
        </div>
      </StockMangerLayout>
    </div>
  );
}

export default Inventory;
