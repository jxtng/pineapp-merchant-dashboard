'use client';

import foodIcon from '@/src/assets/dashboardIcons/food.svg';
import { InventoryLayout } from '@/src/components/layouts/inventoryLayout';
import Table from '@/src/components/table/Table';
import TCell from '@/src/components/table/TCell';
import Thead from '@/src/components/table/Thead';
import { categories, orderCard } from '@/src/utils/mockdata';
import Image from 'next/image';
import { useState } from 'react';
import { FaPen, FaTrash } from 'react-icons/fa';
type Props = {};

function Inventory({}: Props) {
  const [filterOption, setFilterOption] = useState('All');
  const [searchKeyword, setSearchKeyword] = useState('');
  const filteredInventory = orderCard?.filter((list) => {
    const matchesStatus =
      filterOption === 'All' ||
      filterOption === '' ||
      list.status === filterOption;

    const matchesSearch =
      list?.name?.toLowerCase().includes(searchKeyword.toLowerCase()) ||
      list?.order?.some((item) =>
        item.item.toLowerCase().includes(searchKeyword.toLowerCase())
      );

    return matchesStatus && matchesSearch;
  });
  const inventoryTabs = ['All', 'Food & Breverages', 'Linens'];
  const theader = [
    'Product',
    'Product Name',
    'Item Id',
    'Stock',
    'Category',
    'Unit Price',
    'Expected Revenue',
    'Availability',
  ];
  return (
    <div>
      <InventoryLayout
        newOrder={true}
        headerLink={inventoryTabs}
        setFilterOption={setFilterOption}
        setSearchKeyword={setSearchKeyword}
        filterOption={filterOption}
      >
        <div>
          {/* <Table
            headerClasses={"bg-transparent text-black"}
            headColumns={
              <>
                <th>
                  <input type="checkbox" />
                </th>
                {theader.map((item) => (
                  <Thead key={item} text={item} />
                ))}
              </>
            }
            rows={categories.map((items, i) => (
              <tr
                key={i}
                className={
                  i % 2 === 0
                    ? "bg-[#008B4D]/[4%]"
                    : "border-[1px] mt-[40px] border-[#F77937]/[50%] bg-[#F77937]/[4%]"
                }
              >
                <TCell>
                  <input type="checkbox" />
                </TCell>
                <TCell>
                  <Image src={foodIcon} alt="" />
                </TCell>
                <TCell>
                  <p className="text-[14px] font-[700] leading-[24px]">
                    {items.name}
                  </p>
                  <p className="text-[14px] font-[300] leading-[24px]">
                    {items.desc}
                  </p>
                </TCell>
                <TCell>
                  <p className="text-[14px] font-[400] leading-[24px]">
                    #{items.id}
                  </p>
                </TCell>
                <TCell>
                  <p className="text-[14px] font-[400] leading-[24px]">
                    {items.stock} In Stock
                  </p>
                </TCell>
                <TCell>
                  <p className="text-[14px] font-[400] leading-[24px]">
                    {items.category}
                  </p>
                </TCell>
                <TCell>
                  <p className="text-[14px] font-[400] leading-[24px]">
                    #{items.price}
                  </p>
                </TCell>
                <TCell>
                  <p className="text-[14px] font-[400] leading-[24px]">
                    #{items.revenue}
                  </p>
                </TCell>
                <TCell>
                  {items.availability ? (
                    <p className="text-[14px] text-[#008B4D] font-[400] leading-[24px]">
                      In Stock
                    </p>
                  ) : (
                    <p className="text-[14px] text-red-500 font-[400] leading-[24px]">
                      Out of Stock
                    </p>
                  )}
                </TCell>
                <TCell>
                  <button>
                    <FaPen />
                  </button>
                </TCell>
                <TCell>
                  <button>
                    <FaTrash color="#E70000" />
                  </button>
                </TCell>
              </tr>
            ))}
          /> */}
        </div>
      </InventoryLayout>
    </div>
  );
}

export default Inventory;
