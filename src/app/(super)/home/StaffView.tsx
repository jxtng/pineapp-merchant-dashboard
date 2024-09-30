import downloadIcon from '@/src/assets/dashboardIcons/download-circle.svg';
import Table from '@/src/components/table/Table';
import { classNames } from '@/src/utils/function';
import { useState } from 'react';
import { ChairmanStatCard } from '@/src/components/statCards/card';
import Select from '@/src/components/select/select';
import { useGetStaff } from '@/src/hooks/dashboardQueries/staffQueries';
import dayjs from 'dayjs';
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
  const staff = useGetStaff(page + 1);
  // console.log({ staff });
  const stats = [
    {
      amount: staff?.data?.meta?.total ?? 0,
      tag: 'Total Number of Staff',
      isMoney: false,
    },
    {
      amount: staff?.data?.meta?.total ?? 0,
      tag: 'Number Active Staff',
      tagSecondary: 'Number Deactivated  Staff',
      amountSecondary: 0,
      isMoney: false,
    },
    {
      amount: 0,
      date: 'June 2024',
      tag: 'Total Salary Payout',
      icon: downloadIcon,
    },
    {
      amount: 0,
      date: 'June 2024',
      tag: 'Monthly PAYE Generated ',
      icon: downloadIcon,
    },
  ];
  const columns = [
    {
      Header: 'Employee Name',
      accessor: 'user.name',
    },
    {
      Header: 'Staff ID',
      accessor: '_id',
      Cell: (row: any) => (
        <span className="truncate max-w-16 inline-block">{row?._id}</span>
      ),
    },
    {
      Header: 'Salary(₦)',
      accessor: 'salary',
    },
    {
      Header: 'Onboarding Date',
      accessor: 'createdAt',
      Cell: (row: any) => (
        <span>{dayjs(row.createdAt).format('DD-MMM-YYYY')}</span>
      ),
    },
    {
      Header: 'Badge/Position',
      accessor: 'role',
    },
    {
      Header: 'Current Status',
      accessor: 'is_active',
      Cell: (row: any) => (
        <span
          className={classNames(
            row.is_active ? 'text-light-green' : 'text-[#D0342C]',
            'font-bold'
          )}
        >
          {row.is_active ? 'active' : 'Deactivated'}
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
            {selected?.name} STAFF LIST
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
          data={
            fullView ? staff?.data?.staffs : staff?.data?.staffs?.slice(0, 5)
          }
          page={page}
          setPage={setPage}
          totalPages={
            Math.ceil(staff?.data?.meta?.total / staff?.data?.meta?.limit) ?? 0
          }
          loading={staff?.isLoading}
        />
      </>
    </section>
  );
};

export default StaffView;
