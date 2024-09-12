'use client';

import Empty from '@/src/components/Empty';
import { PrimaryButton } from '@/src/components/button/button';
import Spinner from '@/src/components/spinner';
import BalanceCard from '@/src/components/wallet/BalanceCard';
import PaymentForm from '@/src/components/wallet/PaymentForm';
import { useGetMerchantTax } from '@/src/hooks/dashboardQueries/useMerchantTax';
import { authAtom } from '@/src/store/authAtoms';
import { addCommasToNumber } from '@/src/utils/function';
import dayjs from 'dayjs';
import { useAtomValue } from 'jotai';
import { isEmpty } from 'lodash';
import { useState } from 'react';
import { FaArrowRightLong } from 'react-icons/fa6';
import { FaAngleDown } from 'react-icons/fa6';

const PayeWallet = () => {
  const [activeView, setActiveView] = useState('wallet');
  const auth: any = useAtomValue(authAtom);
  const [page, setPage] = useState(0);

  const merchantTax = useGetMerchantTax(page + 1);
  const [time, setTime] = useState(() => dayjs()?.format('hh:mm'));

  setInterval(() => {
    setTime(dayjs()?.format('hh:mm'));
  }, 5000);

  return (
    <article>
      <section className="bg-white rounded-lg max-w-[53.0625rem] px-6 py-5 flex-1 md:ml-[5%]">
        {activeView === 'wallet' ? (
          <>
            <div className="mb-12">
              <h2 className="text-3xl xxl:text-[2rem] leading-[2.625rem] font-semibold tracking-[2%] text-[#01002E]">
                Welcome {auth?.name} 👌🏼
              </h2>
              <span className="text-[#8C8C8C] text-sm">
                {dayjs()?.format('DD MMMM YYYY')} • {time}
              </span>
              <div
                className="relative text-[0.8594rem] leading-[20.62px] w-max border border-[#712258] flex items-center
          h-[2.0625rem] px-[1.1894rem] text-[#712258] rounded-[0.4012rem] mt-4 font-medium"
              >
                <span className="pr-6">Month</span>
                <FaAngleDown className="absolute right-2 top-1/2 -translate-y-1/2" />
              </div>
            </div>
            <BalanceCard
              bgColor="bg-[#712258]"
              amount={85048055.0}
              extras={
                <div className="flex items-center gap-4 justify-between">
                  <PrimaryButton
                    variant="violet"
                    onClick={() => setActiveView('form')}
                    className="max-w-max h-12 lg:h-[3.3125rem] shadow-[0_1px_8px_rgba(0,0,0,0.24)]"
                  >
                    <span className="flex items-center gap-2">
                      <span>
                        <span className="max-md:hidden">Swipe to</span> Credit
                        Account
                      </span>
                      <FaArrowRightLong className="text-white" />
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
                merchantTax?.data?.tax?.map((item: any) => (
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
                      #{addCommasToNumber(item.amount as unknown as number)}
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
    </article>
  );
};

export default PayeWallet;
const topMerchants = [
  { name: 'Haven Homes', amount: 8020455.5, percentage: 60 },
  { name: 'Tripz', amount: 9006540.0, percentage: 75 },
  { name: 'Foodiz Palace', amount: 10205875.25, percentage: 85 },
];
