'use client';

import foodIcon from '@/src/assets/dashboardIcons/food.svg';
import { MenuLayout } from '@/src/components/layouts/menuLayout';
import Table from '@/src/components/table/Table';
import TCell from '@/src/components/table/TCell';
import Thead from '@/src/components/table/Thead';
import { categories, orderCard } from '@/src/utils/mockdata';
import Image from 'next/image';
import { useState } from 'react';
import { FaPen, FaTrash } from 'react-icons/fa';
type Props = {};

function Menu({}: Props) {
  const [filterOption, setFilterOption] = useState('Normal Menu');
  const [searchKeyword, setSearchKeyword] = useState('');
  const filteredOrderCards = orderCard?.filter((list) => {
    const matchesStatus =
      filterOption === 'Normal Menu' ||
      filterOption === '' ||
      list.status === filterOption;

    const matchesSearch =
      list?.name?.toLowerCase().includes(searchKeyword.toLowerCase()) ||
      list?.order?.some((item) =>
        item.item.toLowerCase().includes(searchKeyword.toLowerCase())
      );

    return matchesStatus && matchesSearch;
  });
  const menuTabs = [
    'Normal Menu',
    'Special Deal',
    'New Year Special',
    'Dersert and Drinks',
  ];
  const theader = [
    'Product',
    'Product Name',
    'Item Id',
    'Stock',
    'Category',
    'Price',
    'Availability',
  ];
  return (
    <div>
      <MenuLayout
        newMenu={true}
        headerLink={menuTabs}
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
      </MenuLayout>
    </div>
  );
}

export default Menu;
