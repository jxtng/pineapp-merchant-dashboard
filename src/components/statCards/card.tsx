import { useDataQueries } from '@/src/hooks/useDataQueries';
import { addCommasToNumber, classNames, notify } from '@/src/utils/function';
import { Field, FieldProps, Form, FormikProvider, useFormik } from 'formik';
import Image from 'next/image';
import React, { useEffect } from 'react';
import { PrimaryButton } from '../button/button';
import TinyBarChart from '../charts/bars/charts';
import { PrimaryInput } from '../inputs/input';
import Modal, { useModal } from '../modals/modal';
import Select from '../select/select';
import { useGetMerchantDetails } from '@/src/hooks/dashboardQueries/useMerchant';
import Spinner from '../spinner';
import {
  useAccountsMutations,
  useGetAccountByReference,
} from '@/src/hooks/dashboardQueries/useAccounts';
import { useRouter } from 'next/navigation';

interface CardProps {
  variant?: 'chairman' | 'admin' | 'merchant';
  styles?: string;
  tag?: string | number;
  tagSecondary?: string;
  amount?: number;
  amountSecondary?: number;
  date?: string | number;
  currency?: string;
  icon?: string;
  barColor?: string;
  tagColor?: string;
  amountColor?: string;
  dateColor?: string;
  color?: string | number;
  uData?: number[];
  isMoney?: boolean;
  xLabels?: string[];
  label? : string | number
}

export const ChairmanStatCard: React.FC<CardProps> = ({
  variant,
  styles,
  date,
  amount = 0,
  currency,
  tag,
  icon,
  amountColor,
  dateColor,
  color,
  xLabels,
  uData,
  barColor,
  tagColor,
  isMoney = true,
  tagSecondary,
  amountSecondary,
  label
}) => {
  return (
    <div
      className={`w-full relative ${
        color ? color : 'bg-transparent'
      }  flex flex-col items-start font-manrope justify-between  p-4 ${
        styles ? styles : 'min-h-[140.03px] '
      }   rounded-[7.4px] border-[0.74px] border-green`}
    >
      <div
        className={` ${
          tagColor ? tagColor : 'text-green'
        } font-medium text-[14.8px] leading-[20.22px]`}
      >
        {tag}
      </div>
      <div
        className={`font-manrope font-bold text-[23.68px] leading-[32.5px] mt-4 ${
          amountColor ? amountColor : 'text-text-black'
        }`}
      >
        {isMoney && currency} {addCommasToNumber(amount)}
      </div>
      {tagSecondary && (
        <>
          <div
            className={` ${
              tagColor ? tagColor : 'text-green'
            } font-medium text-[14.8px] leading-[20.22px]`}
          >
            {tagSecondary}
          </div>
          {amountSecondary && (
            <div
              className={`font-manrope font-bold text-[23.68px] leading-[32.5px] ${
                amountColor ? amountColor : 'text-text-black'
              }`}
            >
              {isMoney && currency} {addCommasToNumber(amountSecondary)}
            </div>
          )}
        </>
      )}
      <div className="mt-auto font-manrope font-medium flex w-full items-end justify-between text-[11.84px] leading-[16.18px] ">
        <p
          className={classNames(
            dateColor,
            uData && xLabels ? 'py-4' : 'pt-4',
            'text-text-black'
          )}
        >
          {date}
        </p>
        {uData && xLabels && (
          <TinyBarChart barColor={barColor} uData={uData} xLabels={xLabels} />
        )}
      </div>
      {icon && (
        <Image
          className={classNames(
            amount <= 0 ? 'saturate-0' : '',
            'flex h-auto w-auto flex-col absolute right-[10px] top-[30px] mt-4'
          )}
          alt="icon"
          src={icon}
        />
      )}
      <div className="mt-2 font-medium text-[14px] text-[#333]">
  {label}
</div>

    </div>
  );
};

export const TaxAction = () => {
  const router = useRouter();
  const { isOpen, openModal, closeModal } = useModal();
  const { data: merchantDetails, isLoading: isLoadingDetails } =
    useGetMerchantDetails();
  const { data, isLoading } = useGetAccountByReference(
    merchantDetails?.merchant?.account_reference
  );

  return isLoading || isLoadingDetails ? (
    <Spinner />
  ) : (
    <div>
      <div className="lg:flex fex-col gap-8 items-start w-full">
        <div className="flex flex-col flex-1 gap-8 p-3 lg:p-6">
          <div>
            <p className="text-3xl font-medium font-manrope">
              Welcome Business Owner 👌🏼
            </p>
            <p className="text-sm font-normal font-manrope">
              Easily view your business revenue by selecting a specific date or
              month. You can also manage staff salary payments and handle
              purchase taxes directly from the Wallet and Payment section.
            </p>
          </div>
          <div
            className={`w-full relative flex-col gap-5 bg-transparent  items-start font-manrope justify-between  p-4 min-h-[140.03px] rounded-[7.4px] border-[0.74px] border-green`}
          >
            <div className=" text-black ">
              <p className="font-manrope text-sm font-normal ">
                Total Revenue Generated
              </p>
              <p className="text-3xl font-bold">
                ₦ {addCommasToNumber(data?.account?.balance)}
              </p>
            </div>

            <div className="flex justify-between gap-6 w-full items-center">
              <PrimaryButton
                onClick={() => router.push('purchase/details')}
                variant="transparent"
                className="font-medium mx-12 my-3 text-green lg:h-[3.5rem] h-[3rem] text-sm md:text-base whitespace-nowrap  lg:text-lg rounded-[8px] flex font-manrope items-center px-[40px] justify-center flex-col text-center border=white border-[1px]"
              >
                View Details →
              </PrimaryButton>
            </div>
          </div>
          <PrimaryButton
            onClick={() => router.push('purchase/tax')}
            variant="transparent"
          >
            Pay Purchase tax
          </PrimaryButton>
        </div>
        <div className="flex flex-col flex-1 gap-8 p-3 lg:p-6">
          <div>
            <p className="text-3xl font-medium font-manrope">Fund Wallet 👌🏼</p>
            <p className="text-sm font-normal font-manrope">
              Fund your Pine Business Grow Wallet and easily make your business
              purchase tax fee and also make staff salary from this wallet
            </p>
          </div>
          <div
            className={`w-full relative flex-col gap-5 bg-green  flex items-start font-manrope justify-between  p-4 min-h-[140.03px] rounded-[7.4px] border-[0.74px] border-green`}
          >
            <div className=" text-white ">
              <p className="font-manrope text-sm font-normal ">
                Wallet Balance
              </p>
              <p className="text-3xl font-bold">
                ₦ {addCommasToNumber(data?.account?.balance)}
              </p>
            </div>

            <div className="lg:flex flex-col justify-between gap-2 lg:gap-6 w-full items-center">
              <PrimaryButton
                variant="transparent"
                className="font-medium text-white lg:h-[3.5rem] h-[3rem] text-sm md:text-base whitespace-nowrap  lg:text-lg rounded-[8px] flex font-manrope items-center px-[40px] justify-center flex-col text-center border=white border-[1px]"
              >
                Withdraw funds →
              </PrimaryButton>
              <PrimaryButton className="lg:h-[3.5rem] h-[3rem] shadow-2xl bg-[#155127]">
                Fund Wallet →
              </PrimaryButton>
            </div>
          </div>
          <PrimaryButton
            variant="transparent"
            onClick={() => router.push('staff/pay-salary')}
          >
            Pay Staff Salary
          </PrimaryButton>
        </div>
      </div>
      {isOpen && (
        <Modal isOpen={isOpen}>
          <PayCard
            closeModal={closeModal}
            isOpen={isOpen}
            account={data?.account}
          />
        </Modal>
      )}
    </div>
  );
};

const PayCard = ({
  closeModal,
  isOpen,
  account,
}: {
  closeModal: () => void;
  isOpen: boolean;
  account: any;
}) => {
  const { intitateTransfer } = useAccountsMutations();
  const options = [
    { label: 'January', value: 'January' },
    { label: 'Feburary', value: 'Feburary' },
    { label: 'March', value: 'March' },
    { label: 'April', value: 'April' },
    { label: 'May', value: 'May' },
    { label: 'June', value: 'June' },
    { label: 'July', value: 'July' },
    { label: 'August', value: 'August' },
    { label: 'September', value: 'September' },
    { label: 'October', value: 'October' },
    { label: 'November', value: 'November' },
    { label: 'December', value: 'December' },
  ];
  const { bankList, bankDetails } = useDataQueries();
  const bankOptions =
    bankList?.banks?.map((bank: any) => ({
      label: bank.name,
      value: bank.code,
    })) || [];
  const initialValues = {
    account_details: {
      account_name: '',
      account_number: '',
      bank: {
        code: '',
        name: '',
      },
    },
    amount: 0,
  };
  const formik = useFormik({
    initialValues,
    validationSchema: '',
    onSubmit: (values) => {
      const amount = 0;
      if (amount > 100) {
        intitateTransfer.mutateAsync({
          from: account?.account_reference,
          bank_code: values?.account_details?.bank?.code,
          account_number: values?.account_details?.account_number,
          amount: Number(values?.amount?.toString()?.replace(/,/g, '')),
          reference: account?.account_reference,
        });
      } else {
        notify('Amount should be greater than 100', { type: 'error' });
      }
    },
  });
  if (intitateTransfer.isSuccess) {
    closeModal();
  }
  useEffect(() => {
    if (
      formik.values.account_details &&
      formik.values.account_details?.account_number?.length === 10 &&
      formik.values.account_details?.bank?.code
    ) {
      const accountNumber = formik.values.account_details?.account_number;
      const bankCode = formik.values.account_details?.bank?.code;

      bankDetails.mutate(
        {
          account_number: accountNumber,
          bank_code: bankCode,
        },
        {
          onSuccess: (response) => {
            const { data } = response;
            console.log({ data });
            if (data?.account?.accountName) {
              formik.setFieldValue(
                `account_details.account_name`,
                data.account.accountName
              );
            }
          },
          onError: (error) => {
            console.error('API error:', error);
            formik.setFieldError(`account_details.account_name`, error.message);
          },
        }
      );
    }
  }, [formik.values.account_details]);

  return (
    <div className="bg-white h-auto w-[70%] flex-col gap-5 justify-center flex rounded-lg p-12">
      <div className="mb-16 items-center justify-between flex relative h-auto">
        <button
          onClick={() => closeModal()}
          className="w-[35.66px] hidden lg:block rounded-full items-center text-center text-md h-[35.66px] bg-[#333333] text-white font-[500]"
        >
          {!isOpen ? '>' : '<'}
        </button>
        <button
          onClick={() => closeModal()}
          className=" border-[2px] border-[#333] text-black left-2 w-[35.66px] rounded-full items-center text-center h-[35.66px] bg-transparent text-md font-[500]"
        >
          x
        </button>
      </div>
      <div className="flex flex-row items-center justify-between">
        <div>
          <p className="font-semibold text-xl lg:text-3xl text-[#01002E] font-manrope">
            Pay Purchase Tax
          </p>
          <p className="text-[#050404] font-semibold text-xs  ">
            Estimate Tax on Purchase Due
          </p>
        </div>
        <div>
          <Select
            name="date"
            placeholder="August"
            options={options}
            icon={true}
          />
        </div>
      </div>
      <FormikProvider value={formik}>
        <Form className="flex flex-col gap-10 w-full">
          <div>
            <Select
              onSelect={(option: { label: string; value: string }) => {
                formik.setFieldValue(`account_details.bank.name`, option.label);

                formik.setFieldValue(`account_details.bank.code`, option.value);
              }}
              variant="coloured"
              type="text"
              name={`account_details.bank`}
              label="Select Bank"
              placeholder="Select Bank"
              options={bankOptions || []}
              onBlur={formik.handleBlur}
              searchable={true}
            />
          </div>
          <Field name="account_details.account_number">
            {({ field, meta }: FieldProps) => (
              <PrimaryInput
                placeholder="Enter Account number "
                label="Account Number"
                variant="plain"
                {...field}
                error={meta.touched && meta.error ? meta.error : ''}
              />
            )}
          </Field>
          <div className="flex w-fit border-green rounded-lg text-green border-[2px] p-4 font-normal text-sm font-manrope">
            Recipient Name: {formik.values.account_details.account_name ?? ''}
          </div>
          <Field name="amount">
            {({ meta }: FieldProps) => (
              <PrimaryInput
                name="amount"
                placeholder="amount"
                label="Amount"
                suffix="NGN"
                variant="plain"
                value={formik.values.amount}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={meta.touched && meta.error ? meta.error : ''}
              />
            )}
          </Field>
          <PrimaryButton
            variant="green"
            type="submit"
            disabled={intitateTransfer?.isPending}
          >
            {intitateTransfer?.isPending && <Spinner />}
            Proceed
          </PrimaryButton>
        </Form>
      </FormikProvider>
    </div>
  );
};
