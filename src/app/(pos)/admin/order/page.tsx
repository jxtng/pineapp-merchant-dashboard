'use client';
import { OrderLayout } from '@/src/components/layouts/orderLatout';
import OrderCard from '@/src/components/statCards/orderCard';
import { orderCard } from '@/src/utils/mockdata';
import { useState } from 'react';

function OrderPage() {
  const [filterOption, setFilterOption] = useState('All');
  const [searchKeyword, setSearchKeyword] = useState('');
  const filteredOrderCards = orderCard.filter((list) => {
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
  const orderChoices = ['All', 'In Process', 'Completed', 'Cancelled'];
  return (
    <div className="flex flex-col items-start">
      <OrderLayout
        newOrder={true}
        headerLink={orderChoices}
        setFilterOption={setFilterOption}
        setSearchKeyword={setSearchKeyword}
        filterOption={filterOption}
      >
        <div className="grid md:grid-cols-2 xl:grid-cols-3 place-items-center w-full justify-center gap-3">
          {filteredOrderCards.map((list, index) => (
            <OrderCard
              order={list.order}
              name={list.name}
              status={list.status}
              key={index}
            />
          ))}
        </div>
      </OrderLayout>
    </div>
  );
}

export default OrderPage;
