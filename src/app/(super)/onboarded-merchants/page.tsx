'use client';

import { PrimaryInput } from '@/src/components/inputs/input';
import Select from '@/src/components/select/select';
import Table from '@/src/components/table/Table';
import { useMerchants } from '@/src/hooks/dashboardQueries/useMerchant';
import useDebounce from '@/src/hooks/useDebounce';
import dayjs from 'dayjs';
import { useState } from 'react';

const OnboardedMerchants = () => {
  const [page, setPage] = useState(0);
  const [inputValue, setInputValue] = useState('');
  const debouncedInputValue = useDebounce(inputValue, 700);
  const { merchants } = useMerchants(page + 1, debouncedInputValue);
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
        <button className="underline text-text-black underline-offset-8 font-bold">
          {row.name}
        </button>
      ),
    },
    {
      Header: 'Merchant Category',
      accessor: 'merchantCategory',
      Cell: (row: any) => (
        <span className="text-light-green font-bold">{row.category.name}</span>
      ),
    },
    {
      Header: 'C-TTIN ID',
      accessor: 'cTtInId',
      Cell: (row: any) => <span className="font-bold">{row.tin}</span>,
    },
    {
      Header: 'Onboarding Date',
      accessor: 'onboardingDate',
      Cell: (row: any) => (
        <span className="font-bold">
          {dayjs(row.createdAt).format('DD-MMM-YYYY')}
        </span>
      ),
    },
  ];
  return (
    <article>
      <section className="flex items-center gap-4">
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
        <div>
          <div>
            <Select
              name="filter"
              placeholder="Filter By"
              options={[
                { label: 'Active', value: 'active' },
                { label: 'Deactivated', value: 'deactivated' },
              ]}
              icon={true}
            />
          </div>
        </div>
      </section>
      <section>
        <Table
          headerClasses="bg-[#D0342C] text-white"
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
    </article>
  );
};

export default OnboardedMerchants;
