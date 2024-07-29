'use client';

import downloadIcon from '@/src/assets/dashboardIcons/download-circle.svg';
import filterIcon from '@/src/assets/dashboardIcons/filter.svg';
import { PrimaryInput } from '@/src/components/inputs/input';
import { useModal } from '@/src/components/modals/modal';
import Select from '@/src/components/select/select';
import { ChairmanStatCard } from '@/src/components/statCards/card';
import Table from '@/src/components/table/Table';
import TCell from '@/src/components/table/TCell';
import Thead from '@/src/components/table/Thead';
import { merchantCategories, stores } from '@/src/utils/mockdata';
import Image from 'next/image';
import { useState } from 'react';
import ReactPaginate from 'react-paginate';
const people = [
  {
    name: 'Lindsay Walton',
    title: 'Front-end Developer',
    email: 'lindsay.walton@example.com',
    role: 'Member',
  },
  {
    name: 'ada Walton',
    title: 'Front-end Developer',
    email: 'lindsay.walton@example.com',
    role: 'Member',
  },
  {
    name: 'obi Walton',
    title: 'Front-end Developer',
    email: 'lindsay.walton@example.com',
    role: 'Member',
  },
  // More people...
];

const pageSize = 10;
export default function Home() {
  const [page, setPage] = useState(0);
  const { isOpen, openModal, closeModal } = useModal();
  const stats = [
    {
      amount: 109935.9,
      date: '20 June 2024',
      tag: 'Daily Commissions Remittance',
    },
    {
      amount: 7209935.9,
      date: 'June 17th - June 23rd',
      tag: 'Weekly Commissions Remittance',
    },
    {
      amount: 24209935.9,
      date: 'June 2024',
      tag: 'Monthly Commissions Remittance',
    },
    {
      amount: 24209935.9,
      date: 'June 2024',
      tag: 'Yearly Commissions Remittance',
    },
  ];
  return (
    <article>
      {/* Statistics overview cards */}
      <section className="grid sm:grid-cols-2 lg:grid-cols-4 lg:grid-flow-col lg:grid-cols-fr gap-4 flex-wrap">
        {stats.map((stat, i) => (
          <ChairmanStatCard
            // size="md"
            key={i}
            tag={stat.tag}
            currency="₦"
            icon={downloadIcon}
            amount={stat.amount}
            date={stat.date}
          />
        ))}
      </section>
      {/* Quick links */}
      <section className="flex justify-between items-center gap-4 py-[2.1875rem] xxl:pt-[5.4356rem]">
        <button className="text-green cursor-pointer hover:text-green/50">
          View Analytics
        </button>
        <button className="text-green cursor-pointer hover:text-green/50">
          Download Report
        </button>
      </section>
      {/* Search and filters */}
      <section className="flex items-center gap-4">
        <div className="flex-1 w-full">
          <PrimaryInput
            variant="plain"
            type="search"
            placeholder="Search"
            name="search"
          />
        </div>
        <div className="">
          <Select
            name="merchant"
            placeholder="Merchant Category"
            options={merchantCategories}
            icon={<Image src={filterIcon} alt="filter" />}
          />
        </div>
        <div>
          <Select
            name="merchant"
            placeholder="Merchant Category"
            options={merchantCategories}
            icon={<Image src={filterIcon} alt="filter" />}
          />
        </div>
      </section>
      {/* Table */}
      <section>
        <Table
          headColumns={theader.map((item) => (
            <Thead key={item} text={item} />
          ))}
          rows={stores.map((store, i) => (
            <tr key={store.id}>
              <TCell>{page * pageSize + (i + 1)}</TCell>
              <TCell>
                <button className="underline text-text-black underline-offset-8 font-bold">
                  {store.name}
                </button>
              </TCell>
              <TCell>
                <span className="text-light-green font-bold">
                  {store.category}
                </span>
              </TCell>
              <TCell>
                <span className="text-[#344BFD] font-bold">{store.eod}</span>
              </TCell>
              <TCell>
                <span className="text-light-green font-bold">{store.eow}</span>
              </TCell>
              <TCell>
                <span className="font-bold                            ">
                  {store.tin}
                </span>
              </TCell>
            </tr>
          ))}
        />
        <ReactPaginate
          breakLabel="..."
          previousLabel={'Prev'}
          nextLabel={'Next'}
          forcePage={page}
          onPageChange={(e) => {
            console.log({ e });
            setPage(e.selected);
          }}
          pageRangeDisplayed={2}
          pageCount={10}
          renderOnZeroPageCount={null}
          containerClassName={
            'flex items-center justify-center pt-8 gap-1.5 font-semibold'
          }
          previousLinkClassName={
            'h-8 min-w-8 bg-white rounded-lg px-2 flex items-center justify-center shadow'
          }
          pageLinkClassName={
            'h-8 min-w-8 bg-white active:bg-green rounded-lg px-2 flex items-center justify-center shadow text-[#333333] transition-all duration-300 ease-in-out'
          }
          nextLinkClassName={
            'h-8 min-w-8 bg-white rounded-lg px-2 flex items-center justify-center shadow'
          }
          disabledClassName={'text-[#CCCCCC]'}
          activeLinkClassName={'!bg-green !text-white'}
        />
      </section>
    </article>
  );
}
const theader = [
  'SN',
  'Merchant Name',
  'Merchant Category',
  'EoD Swipe(₦)',
  'EoW Swipe(₦)',
  'C-TTIN ID',
];
