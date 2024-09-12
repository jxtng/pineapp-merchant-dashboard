import downloadIcon from '@/src/assets/dashboardIcons/download-circle.svg';
import Table from '@/src/components/table/Table';
import { staffList } from '@/src/utils/mockdata';
import { classNames } from '@/src/utils/function';
import { useState } from 'react';
import { ChairmanStatCard } from '@/src/components/statCards/card';
import Select from '@/src/components/select/select';

const StaffView = ({
  selected,
  fullView,
  setView,
}: {
  setView: (x: string) => void;
  selected: Record<string, any>;
  fullView?: boolean;
}) => {
  const [page, setPage] = useState(0);
  const [value, setValue] = useState({
    startDate: new Date(),
    endDate: new Date().setMonth(11),
  });
  const stats = [
    {
      amount: 54,
      tag: 'Total Number of Staff',
      isMoney: false,
    },
    {
      amount: 32,
      tag: 'Number Active Staff',
      tagSecondary: 'Number Deactivated  Staff',
      amountSecondary: 3,
      isMoney: false,
    },
    {
      amount: 24209935.9,
      date: 'June 2024',
      tag: 'Total Salary Payout',
      icon: downloadIcon,
    },
    {
      amount: 24209935.9,
      date: 'June 2024',
      tag: 'Monthly PAYE Generated ',
      icon: downloadIcon,
    },
  ];
  const columns = [
    {
      Header: 'SN',
      accessor: 'id',
    },
    {
      Header: 'Employee Name',
      accessor: 'employeeName',
    },
    {
      Header: 'Staff ID',
      accessor: 'staffId',
    },
    {
      Header: 'Salary(₦)',
      accessor: 'salary',
    },
    {
      Header: 'Onboarding Date',
      accessor: 'onboardingDate',
    },
    {
      Header: 'Badge/Position',
      accessor: 'badgePosition',
    },
    {
      Header: 'Current Status',
      accessor: 'currentStatus',
      Cell: (row: any) => (
        <span
          className={classNames(
            row.currentStatus === 'Active'
              ? 'text-light-green'
              : 'text-[#D0342C]',
            'font-bold'
          )}
        >
          {row.currentStatus}
        </span>
      ),
    },
  ];
  return (
    <section>
      {fullView && (
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 lg:grid-flow-col lg:grid-cols-fr gap-4 flex-wrap">
          {stats.map((stat, i) => (
            <ChairmanStatCard
              // size="md"
              key={i}
              tag={stat.tag}
              isMoney={stat.isMoney}
              currency="₦"
              icon={stat.icon}
              amount={stat.amount}
              tagSecondary={stat.tagSecondary}
              amountSecondary={stat.amountSecondary}
              date={stat.date}
            />
          ))}
        </div>
      )}
      <>
        <div className="flex justify-between gap-10 items-center mt-10">
          <h2 className="text-green text-xl xxl:text-2xl font-bold">
            XYZ MALL STAFF LIST
          </h2>
          {fullView ? (
            <div>
              <Select
                name="merchant"
                placeholder="Filter By"
                options={[
                  { label: 'Active', value: 'active' },
                  { label: 'Deactivated', value: 'deactivated' },
                ]}
                icon={true}
              />
            </div>
          ) : (
            <button
              onClick={() => setView('staff')}
              className="text-green cursor-pointer max-md:text-xs hover:text-green/50 ml-auto"
            >
              View More &gt;&gt;&gt;
            </button>
          )}
        </div>
        <Table
          headerClasses="bg-[#D0342C] text-white"
          columns={columns}
          data={fullView ? staffList : staffList?.slice(0, 5)}
          page={page}
          setPage={setPage}
          totalPages={1}
        />
      </>
    </section>
  );
};

export default StaffView;
