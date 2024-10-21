'use client';
import Empty from '@/src/components/Empty';
import { PrimaryInput } from '@/src/components/inputs/input';
import Spinner from '@/src/components/spinner';
import PurchaseTaxCard from '@/src/components/statCards/purchaseTaxCard';
import { useGetAccountByReference } from '@/src/hooks/dashboardQueries/useAccounts';
import { useGetMerchantDetails } from '@/src/hooks/dashboardQueries/useMerchant';
import {
  useGetMerchantTax,
  // useMerchantTaxMutations,
} from '@/src/hooks/dashboardQueries/useMerchantTax';
import useDebounce from '@/src/hooks/useDebounce';
import usePayWithMonify from '@/src/hooks/usePayWithMonify';
import { addCommasToNumber, notify } from '@/src/utils/function';
import dayjs from 'dayjs';
import { isEmpty } from 'lodash';
import { useState } from 'react';

function PurchaseTaxHistory() {
  const { data: merchantDetails, isLoading: isLoadingDetails } =
    useGetMerchantDetails();
  const [page, setPage] = useState(0);
  const [inputValue, setInputValue] = useState('');
  const debouncedInputValue = useDebounce(inputValue, 700);
  const { data, isLoading } = useGetMerchantTax(page, debouncedInputValue);
  const payWithMonify = usePayWithMonify();
  // const { payTax } = useMerchantTaxMutations();

  const { data: accounts, isLoading: isLoadingAccounts } =
    useGetAccountByReference(merchantDetails?.merchant?.account_reference);

  const handlePay = (item: any) => {
    if (accounts?.account?.balance >= item.amount) {
      payWithMonify({
        amount: item.amount,
        currency: 'NGN',
        reference: String(new Date().getTime()),
        customerFullName: merchantDetails?.merchant?.name,
        customerEmail:
          merchantDetails?.merchant?.business_email ??
          `${item._id}@merchant.com`,
        apiKey: 'MK_TEST_7WYUDA06P0',
        contractCode: '4935116289',
        paymentDescription: `${item?.sub_total + item?.tax} paid for tax #${
          item._id
        }`,
        metadata: {
          tax_id: item._id,
          merchant_id: item?.merchant,
          payment_description: `${item?.sub_total + item?.tax} paid for tax #${
            item._id
          }`,
        },
        incomeSplitConfig: [
          {
            subAccountCode: 'MFY_SUB_093287968902',
            feePercentage: 95,
            accountNumber: '1014312518',
            accountName: 'LOISSE AND TAMAR CONSULTING LIMITED',
            currencyCode: 'NGN',
            email: 'pineapprepo@gmail.com',
            bankCode: '057',
            bankName: 'Zenith bank',
            defaultSplitPercentage: 95,
            settlementProfileCode: '8717495899',
            feeBearer: true,
          },
          {
            subAccountCode: 'MFY_SUB_269665872920',
            feePercentage: 5,
            accountNumber: '0236251503',
            accountName: 'OFOEDUM CHUKWUBUIKEM PETER',
            currencyCode: 'NGN',
            email: 'ikempeter2020@gmail.com',
            bankCode: '058',
            bankName: 'GTBank',
            defaultSplitPercentage: 5,
            settlementProfileCode: '8717495899',
            feeBearer: true,
          },
        ],
        onComplete: (response: any) => {
          if (response.status === 'FAILED') {
            notify('Payment failed, please try again later', {
              type: 'error',
              duration: 3000,
            });
          }
          if (response.status === 'SUCCESS') {
            notify(
              'Payment Sent successfully, Continue with your activities, comeback a little later to view your updated status',
              { type: 'success', duration: 6000 }
            );
          }
        },
      });
    } else {
      // payTax
      //   .mutateAsync({ tax_id: item._id })
      //   .then(() =>
      //     notify(
      //       notify('Payment Sent successfully', {
      //         type: 'success',
      //         duration: 5000,
      //       })
      //     )
      //   )
      //   .catch((error) => {
      //     console.log({ error });
      //     notify(error?.message, { type: 'error', duration: 3000 });
      //   });
    }
  };

  return (
    <div>
      <PrimaryInput
        name="search"
        type="search"
        size="sm"
        placeholder="search"
        bg="bg-[#FFFFF0]"
        value={inputValue}
        onChange={(e: any) => setInputValue(e.target.value)}
      />
      {isLoading || isLoadingAccounts || isLoadingDetails ? (
        <div className="py-6">
          <Spinner />
        </div>
      ) : isEmpty(data?.tax) ? (
        <div className="py-6">
          <Empty />
        </div>
      ) : (
        data?.tax?.map((list: any) => (
          <PurchaseTaxCard
            isPaid={list.status === 'PAID'}
            date={list.date}
            text2={`₦${addCommasToNumber(list.amount)}`}
            text={`${dayjs(list.date).format('MMMM YYYY:')} Purchase Tax`}
            key={list._id}
            callback={() => (isLoadingAccounts ? handlePay(list) : null)}
          />
        ))
      )}
    </div>
  );
}

export default PurchaseTaxHistory;
