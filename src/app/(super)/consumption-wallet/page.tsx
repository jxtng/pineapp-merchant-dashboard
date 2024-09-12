'use client';
import { PrimaryButton } from '@/src/components/button/button';
import BalanceCard from '@/src/components/wallet/BalanceCard';
import { addCommasToNumber, classNames } from '@/src/utils/function';
import { FaArrowRightLong } from 'react-icons/fa6';
import ProgressBar from '@/src/components/progressBar';
import { useState } from 'react';
import PaymentForm from '@/src/components/wallet/PaymentForm';
import { useGetMerchantTax } from '@/src/hooks/dashboardQueries/useMerchantTax';
import Spinner from '@/src/components/spinner';
import dayjs from 'dayjs';
import { isEmpty } from 'lodash';
import Empty from '@/src/components/Empty';
import { authAtom } from '@/src/store/authAtoms';
import { useAtomValue } from 'jotai';

const ConsumptionTax = () => {
  const [activeView, setActiveView] = useState('wallet');
  const [page, setPage] = useState(0);
  const merchantTax = useGetMerchantTax(page + 1);
  const auth: any = useAtomValue(authAtom);
  const [time, setTime] = useState(() => dayjs()?.format('hh:mm'));
  setInterval(() => {
    setTime(dayjs()?.format('hh:mm'));
  }, 5000);
  return (
    <article className="max-md:flex-col gap-6 flex md:gap-3">
      <section
        className={classNames(
          activeView !== 'wallet' ? 'md:ml-[5%]' : '',
          'bg-white rounded-lg max-w-[53.0625rem] px-6 py-5 flex-1'
        )}
      >
        {activeView === 'wallet' ? (
          <>
            <div className="mb-12">
              <h2 className="text-zxl sm:text-3xl xxl:text-[2rem] leading-[2.625rem] font-semibold tracking-[2%] text-[#01002E]">
                Welcome {auth?.name} 👌🏼
              </h2>
              <span className="text-[#8C8C8C] text-sm">
                {dayjs()?.format('DD MMMM YYYY')} • {time}
              </span>
            </div>
            <BalanceCard
              bgColor="bg-green"
              amount={85048055.0}
              extras={
                <div className="max-sm:flex-col flex items-center gap-4 justify-between max-sm:mt-6">
                  <PrimaryButton
                    variant="green"
                    className="sm:max-w-max h-12 lg:h-[3.3125rem] shadow-[0_1px_8px_rgba(0,0,0,0.24)]"
                  >
                    <span className="flex items-center gap-2 whitespace-nowrap">
                      <span>View Details </span>
                      <FaArrowRightLong />
                    </span>
                  </PrimaryButton>
                  <PrimaryButton
                    variant="green"
                    onClick={() => setActiveView('form')}
                    className="sm:max-w-max h-12 lg:h-[3.3125rem] shadow-[0_1px_8px_rgba(0,0,0,0.24)]"
                  >
                    <span className="flex items-center gap-2">
                      <span>
                        <span className="max-md:hidden">Swipe to</span> Credit
                        Account
                      </span>
                      <FaArrowRightLong />
                    </span>
                  </PrimaryButton>
                </div>
              }
            />
            <div className="mt-8 rounded-2xl border border-[#E8E8E8] divide-y divide-[#E8E8E8]">
              <div className="flex items-center justify-between pl-6 pr-[0.5625rem] py-4">
                <span className="text-lg text-[#01002E] font-bold">
                  Recents Transactions
                </span>

                <span className="text-xs font-semibold text-[#0038D9] cursor-pointer">
                  VIEW ALL
                </span>
              </div>
              {merchantTax?.isLoading ? (
                <Spinner />
              ) : isEmpty(merchantTax?.data?.tax) ? (
                <div className="py-3">
                  <Empty />
                </div>
              ) : (
                merchantTax?.data?.tax.map((item: any) => (
                  <div
                    key={item._id}
                    className="flex items-center justify-between pl-6 pr-[0.5625rem] py-4"
                  >
                    <div className="flex flex-col">
                      <span className="text-sm text-[#01002E] font-bold">
                        {item.name}
                      </span>
                      <small className="text-xs text-[#A5A5A5]">
                        {dayjs(item.date).format('MMMM DD, YYYY ')}
                      </small>
                    </div>
                    <div className="text-sm font-bold">
                      {addCommasToNumber(item.amount as unknown as number)}
                    </div>
                  </div>
                ))
              )}
            </div>
          </>
        ) : (
          <PaymentForm setActiveView={setActiveView} />
        )}
      </section>
      {activeView === 'wallet' && (
        <section className="md:max-w-[21.375rem] space-y-8 flex-1 ">
          <div className="rounded-xl bg-white border-[0.73px] border-[#E8E8E8] min-h-[11.1875rem] w-full  shadow-[0_4px_4px_0px_rgba(0,0,0,0.02)] p-4 xl:p-6">
            <div className="flex items-center justify-between mb-6">
              <span className="text-lg text-green font-bold">
                Best Merchant
              </span>
            </div>
            <div>
              <h3 className="text-sm text-[#01002E] mb-3 flex items-center justify-between ">
                <span className="tracking-[-2%]">AYZ MALL</span>
                <span className="font-bold">14,020,455.35</span>
              </h3>
              <div className="relative">
                <span className="absolute text-lg -top-1 left-[65%] leading-[14px] font-bold text-[#111827]">
                  |
                </span>
                <ProgressBar
                  percentage={95}
                  height={'h-2'}
                  color="bg-[#4BB543]"
                />
              </div>
              <p className="text-[#4F4F4F] mt-3 text-[0.6875rem] leading-[1.125rem]">
                Generated the highest revenue for the month
              </p>
            </div>
          </div>

          <div className="rounded-xl bg-white border-[0.73px] border-[#E8E8E8] min-h-[179px] w-full  shadow-[0_4px_4px_rgba(0,0,0,0.02)] p-4 xl:p-6">
            <div className="flex items-center justify-between mb-6">
              <span className="text-lg text-green font-bold">
                Recents Transactions
              </span>

              <span className="text-xs font-semibold text-[#0038D9] cursor-pointer">
                VIEW ALL
              </span>
            </div>

            <div className="space-y-8">
              {topMerchants.map((merchant) => (
                <div key={merchant.name}>
                  <h3 className="text-sm text-[#01002E] mb-3 flex items-center justify-between ">
                    <span className="tracking-[-2%]">{merchant.name}</span>
                    <span className="font-bold">
                      {addCommasToNumber(merchant.amount)}
                    </span>
                  </h3>
                  <div className="relative">
                    <span className="absolute text-lg -top-1 left-[65%] leading-[14px] font-bold text-[#111827]">
                      |
                    </span>
                    <ProgressBar
                      percentage={merchant.percentage}
                      height={'h-2'}
                      color="bg-[#4BB543]"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </article>
  );
};

export default ConsumptionTax;
const topMerchants = [
  { name: 'Haven Homes', amount: 8020455.5, percentage: 60 },
  { name: 'Tripz', amount: 9006540.0, percentage: 75 },
  { name: 'Foodiz Palace', amount: 10205875.25, percentage: 85 },
];
