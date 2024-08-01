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
  return (
    <article>
      <section className="flex max-md:flex-col items-center gap-4">
        <div className="flex-1 w-full">
          <PrimaryInput
            variant="plain"
            type="search"
            placeholder="Search"
            name="search"
          />
        </div>
        <div className="flex max-md:w-full gap-4">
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
          headColumns={theader.map((item) => (
            <Thead key={item} text={item} />
          ))}
          rows={merchants.map((merchant, i) => (
            <tr key={merchant.sn}>
              <TCell>{i + 1}</TCell>
              <TCell>
                <button className="underline text-text-black underline-offset-8 font-bold">
                  {merchant.merchantName}
                </button>
              </TCell>
              <TCell>
                <span className="text-light-green font-bold">
                  {merchant.merchantCategory}
                </span>
              </TCell>

              <TCell>
                <span className="font-bold">{merchant.cTtInId}</span>
              </TCell>
              <TCell>
                <span className="font-bold">{merchant.onboardingDate}</span>
              </TCell>
            </tr>
          ))}
        />
        <Pagination page={page} setPage={setPage} totalPages={10} />
      </section>
    </article>
  );
};

export default OnboardedMerchants;
const theader = [
  'SN',
  'Merchant Name',
  'Merchant Category',
  'C-TTIN ID',
  'Onboarding Date',
];
