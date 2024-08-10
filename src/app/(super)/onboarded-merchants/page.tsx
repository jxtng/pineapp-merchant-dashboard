'use client';

import { PrimaryInput } from '@/src/components/inputs/input';
import Select from '@/src/components/select/select';
import Pagination from '@/src/components/table/Pagination';
import Table from '@/src/components/table/Table';
import TCell from '@/src/components/table/TCell';
import Thead from '@/src/components/table/Thead';
import { merchants } from '@/src/utils/mockdata';
import { useState } from 'react';

const OnboardedMerchants = () => {
  const [page, setPage] = useState(0);

  const columns = [
    {
      Header: 'SN',
      accessor: 'sn',
    },
    {
      Header: 'Merchant Name',
      accessor: 'merchantName',
      Cell: (row: any) => (
        <button className="underline text-text-black underline-offset-8 font-bold">
          {row.merchantName}
        </button>
      ),
    },
    {
      Header: 'Merchant Category',
      accessor: 'merchantCategory',
      Cell: (row: any) => (
        <span className="text-light-green font-bold">
          {row.merchantCategory}
        </span>
      ),
    },
    {
      Header: 'C-TTIN ID',
      accessor: 'cTtInId',
      Cell: (row: any) => <span className="font-bold">{row.cTtInId}</span>,
    },
    {
      Header: 'Onboarding Date',
      accessor: 'onboardingDate',
      Cell: (row: any) => (
        <span className="font-bold">{row.onboardingDate}</span>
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
          data={merchants}
        />
        <Pagination page={page} setPage={setPage} totalPages={10} />
      </section>
    </article>
  );
};

export default OnboardedMerchants;
