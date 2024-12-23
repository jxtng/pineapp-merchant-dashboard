'use client';

import downloadIcon from '@/src/assets/dashboardIcons/download-circle.svg';
import { PrimaryInput } from '@/src/components/inputs/input';
import Modal, { useModal } from '@/src/components/modals/modal';
import Select from '@/src/components/select/select';
import { ChairmanStatCard } from '@/src/components/statCards/card';
import Table from '@/src/components/table/Table';
import { merchantCategories } from '@/src/utils/mockdata';
import { useState } from 'react';
import SelectedItemModal from '@/src/components/modals/SelectedItemModal';
import SuperAdminAnalyticsView from './superAdminAnalyticsView';
import DashBoardDetails from './DashBoardDetails';
import DateRangePicker from '@/src/components/filters/DateRangePicker';
import { useAtom } from 'jotai';
import { authAtom } from '@/src/store/authAtoms';
import { useMerchants } from '@/src/hooks/dashboardQueries/useMerchant';
import useDebounce from '@/src/hooks/useDebounce';

const pageSize = 10;

export default function Home() {
  const [value, setValue] = useState({
    startDate: new Date(),
    endDate: new Date().setMonth(11),
  });
  const [auth, setAuth] = useAtom(authAtom);
  const [page, setPage] = useState(0);
  const [selected, setSelected] = useState<any>(null);
  const [activeView, setActiveView] = useState('main');
  const { isOpen, closeModal } = useModal();
  const [inputValue, setInputValue] = useState('');
  const debouncedInputValue = useDebounce(inputValue, 700);
  const { merchants } = useMerchants(page + 1, debouncedInputValue);
  // console.log({ merchants });
  const stats = [
    {
      amount: 0,
      date: '20 June 2024',
      tag: 'Daily Commissions Remittance',
    },
    {
      amount: 0,
      date: 'June 17th - June 23rd',
      tag: 'Weekly Commissions Remittance',
    },
    {
      amount: 0,
      date: 'June 2024',
      tag: 'Monthly Commissions Remittance',
    },
    {
      amount: 0,
      date: 'June 2024',
      tag: 'Yearly Commissions Remittance',
    },
  ];
  const handleOpenDetails = (details: any) => {
    // console.log({ details });
    // @ts-ignore
    setAuth((prev) => ({ ...prev, merchant: details._id }));
    setSelected(details);
    setActiveView('details');
    // openModal();
  };
  // console.log({ auth });
  const columns = [
    {
      Header: 'SN',
      accessor: 'sn',
      Cell: (row: any) => (
        <span className="truncate max-w-16 inline-block">{row._id}</span>
      ),
    },
    {
      Header: 'Merchant Name',
      accessor: 'merchantName',
      Cell: (row: any) => (
        <button
          className="underline text-text-black underline-offset-8 font-bold"
          onClick={() => handleOpenDetails(row)}
        >
          {row.name}
        </button>
      ),
    },
    {
      Header: 'Merchant Category',
      accessor: 'category',
      Cell: (row: any) => (
        <span className="text-light-green font-bold">{row.category.name}</span>
      ),
    },
    // {
    //   Header: 'EoD Swipe(₦)',
    //   accessor: 'eod',
    //   Cell: (row: any) => (
    //     <span className="text-[#344BFD] font-bold">{row.eod}</span>
    //   ),
    // },
    // {
    //   Header: 'EoW Swipe(₦)',
    //   accessor: 'eow',
    //   Cell: (row: any) => (
    //     <span className="text-light-green font-bold">{row.eow}</span>
    //   ),
    // },
    {
      Header: 'C-TTIN ID',
      accessor: 'tin',
      Cell: (row: any) => <span className="font-bold">{row.tin}</span>,
    },
  ];

  return activeView === 'details' ? (
    <DashBoardDetails selected={selected} setActiveView={setActiveView} />
  ) : (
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
      {activeView === 'analytics' ? (
        <SuperAdminAnalyticsView setActiveView={setActiveView} />
      ) : (
        <>
          {/* Quick links */}
          <section className="flex justify-between items-center gap-4 py-[2.1875rem] xxl:pt-[5.4356rem]">
            <button
              className="text-green cursor-pointer hover:text-green/50"
              onClick={() => {
                setActiveView('analytics');
              }}
            >
              View Analytics
            </button>
            <button className="text-green cursor-pointer hover:text-green/50">
              Download Report
            </button>
          </section>
          {/* Search and filters */}
          <section className="flex max-md:flex-col items-center gap-4">
            <div className="flex-1 w-full">
              <PrimaryInput
                variant="plain"
                type="search"
                placeholder="Search"
                name="search"
                onChange={(e: any) => setInputValue(e.target.value)}
                value={inputValue}
              />
            </div>
            <div className="flex max-md:w-full gap-4">
              <div>
                <Select
                  name="merchant"
                  placeholder="Merchant Category"
                  options={merchantCategories}
                  icon={true}
                />
              </div>
              <div>
                <DateRangePicker value={value} setValue={setValue} />
              </div>
            </div>
          </section>
          {/* Table */}
          <section>
            <Table
              columns={columns}
              data={merchants?.data?.merchants ?? []}
              page={page}
              setPage={setPage}
              totalPages={
                Math.ceil(
                  merchants?.data?.meta?.total / merchants?.data?.meta?.limit
                ) ?? 0
              }
              loading={merchants?.isLoading}
            />
          </section>
        </>
      )}
      <Modal isOpen={isOpen} onClose={closeModal}>
        <SelectedItemModal selected={selected} />
      </Modal>
    </article>
  );
}
