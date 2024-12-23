'use client';
import { OrderLayout } from '@/src/components/layouts/orderLatout';
import OrderCard from '@/src/components/statCards/orderCard';
import useOrderQueries from '@/src/hooks/dashboardQueries/orderQueries';
import { sidebarOptionAtom } from '@/src/store/uiAtoms';
import { useAtom } from 'jotai';
import { isEmpty } from 'lodash';
import { ReactNode, useState } from 'react';
import Empty from '../../Empty';
import SidebarOptions from '../../layouts/sidebarOptions';
import Spinner from '../../spinner';

function Order() {
  const [filterOption, setFilterOption] = useState('ALL');
  const { allOrders } = useOrderQueries();
  const orders = allOrders?.data?.orders;

  const [searchKeyword, setSearchKeyword] = useState('');
  const filteredOrderCards = orders?.filter((list: any) => {
    // console.log("Order List:", list);
    const matchesStatus =
      filterOption === 'ALL' ||
      filterOption === '' ||
      list?.status === filterOption;
    const matchesSearch =
      searchKeyword === '' ||
      (list?.items.name
        ?.toLowerCase?.()
        .includes(searchKeyword.toLowerCase()) ??
        false) ||
      (Array.isArray(list?.items) &&
        list.items.some((item: any) =>
          item?.name?.toLowerCase?.().includes(searchKeyword.toLowerCase())
        ));

    return matchesStatus && matchesSearch;
  });

  // console.log("Filtered Order Cards:", filteredOrderCards);

  // console.log(filteredOrderCards);
  const orderChoices = ['ALL', 'PENDING', 'COMPLETED', 'CANCELED'];
  const [opensideBar, setOpensideBar] = useAtom(sidebarOptionAtom);
  const [sidebarChildren, setSidebarChildren] = useState<ReactNode>(null);
  const [sidebarTitle, setSidebarTitle] = useState('');
  const handleSidebarOpen = (children: ReactNode, title: string) => {
    setSidebarChildren(children);
    setSidebarTitle(title);
    setOpensideBar(true);
  };
  return (
    <div className="flex flex-col items-start">
      <OrderLayout
        newOrder={true}
        headerLink={orderChoices}
        setFilterOption={setFilterOption}
        setSearchKeyword={setSearchKeyword}
        filterOption={filterOption}
      >
        {allOrders.isLoading ? (
          <Spinner />
        ) : isEmpty(orders) ? (
          <div className="w-full relative mx-auto mt-10">
            <Empty />
          </div>
        ) : (
          <div className="grid md:grid-cols-2 xl:grid-cols-3 place-items-center w-full justify-center gap-3">
            {filteredOrderCards?.map((list: any, index: number) => (
              <OrderCard
                tax={list.tax}
                sub_total={list.sub_total}
                order_id={list._id}
                items={list.items}
                customer_name={list.customer_name}
                status={list.status}
                key={index}
                number={index}
                onSidebarOpen={handleSidebarOpen}
                date={list.date}
                payment_status={list.payment_status}
              />
            ))}
          </div>
        )}
      </OrderLayout>
      <SidebarOptions>{sidebarChildren}</SidebarOptions>
    </div>
  );
}

export default Order;
