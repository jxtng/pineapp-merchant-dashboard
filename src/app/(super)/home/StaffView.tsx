import { ChairmanStatCard } from '@/src/components/statCards/card';
import downloadIcon from '@/src/assets/dashboardIcons/download-circle.svg';
import Table from '@/src/components/table/Table';
import Thead from '@/src/components/table/Thead';
import TCell from '@/src/components/table/TCell';
import { staffList } from '@/src/utils/mockdata';
import { classNames } from '@/src/utils/function';
import filterIcon from '@/src/assets/dashboardIcons/filter.svg';
import { useState } from 'react';
import Select from '@/src/components/select/select';
import Image from 'next/image';

const StaffView = ({ selected }: { selected: Record<string, any> }) => {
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
  return (
    <section>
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
      <>
        <div className="flex justify-between gap-10 items-center mt-10">
          <h2 className="text-green text-xl xxl:text-2xl font-bold">
            XYZ MALL STAFF LIST
          </h2>
          <div>
            <Select
              name="merchant"
              placeholder="Filter By"
              options={[
                { label: 'Active', value: 'active' },
                { label: 'Deactivated', value: 'deactivated' },
              ]}
              icon={<Image src={filterIcon} alt="filter" />}
            />
          </div>
        </div>
        <Table
          headerClasses="bg-[#D0342C] text-white"
          headColumns={theader.map((item) => (
            <Thead key={item} text={item} />
          ))}
          rows={staffList.map((staff, i) => (
            <tr key={staff.id} className="font-bold">
              <TCell>{i + 1}</TCell>
              <TCell>{staff.employeeName}</TCell>
              <TCell>{staff.staffId}</TCell>
              <TCell>{staff.salary}</TCell>
              <TCell>{staff.onboardingDate}</TCell>
              <TCell>{staff.badgePosition}</TCell>
              <TCell>
                <span
                  className={classNames(
                    staff.currentStatus === 'Active'
                      ? 'text-light-green'
                      : 'text-[#D0342C]',
                    'font-bold'
                  )}
                >
                  {staff.currentStatus}
                </span>
              </TCell>
            </tr>
          ))}
        />
      </>
    </section>
  );
};

export default StaffView;
const theader = [
  'SN',
  'Employee Name',
  'Staff ID',
  'Salary(₦)',
  'Onboarding Date',
  'Badge/Position',
  'Current Status',
];
