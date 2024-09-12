'use client';
import Empty from '@/src/components/Empty';
import { PrimaryInput } from '@/src/components/inputs/input';
import Spinner from '@/src/components/spinner';
import PurchaseHistoryCard from '@/src/components/statCards/purchaseHistoryCard';
import { useGetMerchantTax } from '@/src/hooks/dashboardQueries/useMerchantTax';
import { addCommasToNumber } from '@/src/utils/function';
import dayjs from 'dayjs';
import { isEmpty } from 'lodash';

function PurchaseHistory() {
  const { data, isLoading } = useGetMerchantTax();
  return (
    <div>
      <PrimaryInput
        name="search"
        type="search"
        size="sm"
        placeholder="search"
        bg="bg-[#FFFFF0]"
      />
      {isLoading ? (
        <div className="py-6">
          <Spinner />
        </div>
      ) : isEmpty(data?.tax) ? (
        <div className="py-6">
          <Empty />
        </div>
      ) : (
        data?.tax?.map((list: any) => (
          <PurchaseHistoryCard
            date={list.date}
            text2={`#${addCommasToNumber(list.amount)}`}
            text={`${list.name} - ${dayjs(list.date).format(
              'MMMM DD, YYYY '
            )} Purchase Tax`}
            time={dayjs(list.date).format('hh:mm a')}
            key={list._id}
          />
        ))
      )}
    </div>
  );
}

export default PurchaseHistory;
