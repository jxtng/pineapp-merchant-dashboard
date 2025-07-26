import { useDataQueries } from "@/hooks/useDataQueries";
import { addCommasToNumber, classNames, notify } from "@/lib/utils";
import { Field, FieldProps, Form, FormikProvider, useFormik } from "formik";
import Image from "next/image";
import React, { useEffect } from "react";
import { PrimaryButton } from "../button/button";
import TinyBarChart from "../charts/bars/charts";
import { PrimaryInput } from "../inputs/input";
import Modal, { useModal } from "../modals/modal";
import Select from "../select/select";
import { useGetMerchantDetails } from "@/hooks/dashboardQueries/useMerchant";
import LegacySpinner from "../spinner";
import {
  useAccountsMutations,
  useGetAccountByReference,
} from "@/hooks/dashboardQueries/useAccounts";
import { useRouter } from "next/navigation";

interface CardProps {
  variant?: "chairman" | "admin" | "merchant";
  styles?: string;
  tag?: string | number;
  tagSecondary?: string;
  amount?: number;
  price?: number;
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
  label?: string | number;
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
  label,
}) => {
  return (
    <div
      className={`relative w-full ${
        color ? color : "bg-transparent"
      } flex flex-col items-start justify-between p-4 ${
        styles ? styles : "min-h-[140.03px]"
      } rounded-[7.4px] border-[0.81px] border-primary`}
    >
      <div
        className={` ${
          tagColor ? tagColor : "text-neutral-800"
        } text-xs leading-[20.22px] font-light`}
      >
        {tag}
      </div>

      <div
        className={`mt-4 text-[23.68px] leading-[32.5px] font-bold ${
          amountColor ? amountColor : "text-text-neutral-800"
        }`}
      >
        {isMoney && currency} {addCommasToNumber(amount)}
      </div>
      {tagSecondary && (
        <>
          <div
            className={` ${
              tagColor ? tagColor : "text-green"
            } text-[14.8px] leading-[20.22px] font-medium`}
          >
            {tagSecondary}
          </div>
          {amountSecondary && (
            <div
              className={`text-[23.68px] leading-[32.5px] font-bold ${
                amountColor ? amountColor : "text-text-neutral-800"
              }`}
            >
              {isMoney && currency} {addCommasToNumber(amountSecondary)}
            </div>
          )}
        </>
      )}
      <div className="mt-auto flex w-full items-end justify-between text-[11.84px] leading-[16.18px] font-medium">
        <p
          className={classNames(
            uData && label ? "py-4 font-light" : "pt-4",
            "text-text-neutral-800",
          )}
        >
          {label}
        </p>
        {uData && xLabels && (
          <TinyBarChart barColor={barColor} uData={uData} xLabels={xLabels} />
        )}
      </div>
      {icon && (
        <Image
          className={classNames(
            amount <= 0 ? "saturate-0" : "",
            "absolute top-[30px] right-[10px] flex h-auto w-auto flex-col",
          )}
          alt="icon"
          src={icon}
        />
      )}
    </div>
  );
};

export const TaxAction = () => {
  const router = useRouter();
  const { isOpen, openModal, closeModal } = useModal();
  const { data: merchantDetails, isLoading: isLoadingDetails } =
    useGetMerchantDetails();
  const { data, isLoading } = useGetAccountByReference(
    merchantDetails?.merchant?.account_reference,
  );

  return isLoading || isLoadingDetails ? (
    <LegacySpinner />
  ) : (
    <>
      <div className="fex-col w-full items-start gap-8 lg:flex">
        <div className="flex flex-1 flex-col gap-8">
          <div className="space-y-4">
            <p className="text-3xl font-semibold">
              Welcome to Pine Business Grow Wallet
            </p>
            <p className="font-poppins text-sm font-normal text-neutral-500">
              Today, effortlessly view your business revenue by selecting a
              specific date or month. You can also manage staff salary payments
              and handle purchase taxes directly from the Wallet and Payment
              section.
            </p>
          </div>

          <div className="relative w-full flex-col items-start justify-between gap-5 space-y-8 rounded-[1.25rem] border border-primary bg-transparent p-6">
            <div className="space-y-2 text-neutral-800">
              <p className="text-sm font-normal">Total Revenue Generated</p>
              <p className="text-3xl font-bold">
                ₦ {addCommasToNumber(data?.account?.balance)}
              </p>
            </div>

            <div className="mx-auto w-105 max-w-full">
              <PrimaryButton
                onClick={() =>
                  router.push("/dashboard/wallet-and-payment/history")
                }
                variant="transparent"
              >
                View Invoice Details →
              </PrimaryButton>
            </div>
          </div>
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
    </>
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
    { label: "January", value: "January" },
    { label: "Feburary", value: "Feburary" },
    { label: "March", value: "March" },
    { label: "April", value: "April" },
    { label: "May", value: "May" },
    { label: "June", value: "June" },
    { label: "July", value: "July" },
    { label: "August", value: "August" },
    { label: "September", value: "September" },
    { label: "October", value: "October" },
    { label: "November", value: "November" },
    { label: "December", value: "December" },
  ];
  const { bankList, bankDetails } = useDataQueries();
  const bankOptions =
    bankList?.banks?.map((bank: any) => ({
      label: bank.name,
      value: bank.code,
    })) || [];
  const initialValues = {
    account_details: {
      account_name: "",
      account_number: "",
      bank: {
        code: "",
        name: "",
      },
    },
    amount: 0,
  };
  const formik = useFormik({
    initialValues,
    validationSchema: "",
    onSubmit: (values) => {
      const amount = 0;
      if (amount > 100) {
        intitateTransfer.mutateAsync({
          from: account?.account_reference,
          bank_code: values?.account_details?.bank?.code,
          account_number: values?.account_details?.account_number,
          amount: Number(values?.amount?.toString()?.replace(/,/g, "")),
          reference: account?.account_reference,
        });
      } else {
        notify("Amount should be greater than 100", { type: "error" });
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
                data.account.accountName,
              );
            }
          },
          onError: (error) => {
            console.error("API error:", error);
            formik.setFieldError(`account_details.account_name`, error.message);
          },
        },
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [formik.values.account_details]);

  return (
    <div className="flex h-auto w-[70%] flex-col justify-center gap-5 rounded-lg bg-white p-12">
      <div className="relative mb-16 flex h-auto items-center justify-between">
        <button
          onClick={() => closeModal()}
          className="text-md hidden h-[35.66px] w-[35.66px] items-center rounded-full bg-neutral-800 text-center font-medium text-white lg:block"
        >
          {!isOpen ? ">" : "<"}
        </button>
        <button
          onClick={() => closeModal()}
          className="text-md left-2 h-[35.66px] w-[35.66px] items-center rounded-full border-2 border-[#333] bg-transparent text-center font-medium text-neutral-800"
        >
          x
        </button>
      </div>
      <div className="flex flex-row items-center justify-between">
        <div>
          <p className="text-xl font-semibold text-[#01002E] lg:text-3xl">
            Pay Purchase Tax
          </p>
          <p className="text-xs font-semibold text-[#050404]">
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
        <Form className="flex w-full flex-col gap-10">
          <div>
            <Select
              onSelect={(option: { label: string; value: string }) => {
                formik.setFieldValue(`account_details.bank.name`, option.label);
                formik.setFieldValue(`account_details.bank.code`, option.value);
              }}
              name={`account_details.bank`}
              label="Select Bank"
              placeholder="Select Bank"
              options={bankOptions || []}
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
                error={meta.touched && meta.error ? meta.error : ""}
              />
            )}
          </Field>
          <div className="flex w-fit rounded-lg border-2 border-primary p-4 text-sm font-normal text-primary">
            Recipient Name: {formik.values.account_details.account_name ?? ""}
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
                error={meta.touched && meta.error ? meta.error : ""}
              />
            )}
          </Field>
          <PrimaryButton
            variant="green"
            type="submit"
            disabled={intitateTransfer?.isPending}
          >
            {intitateTransfer?.isPending && <LegacySpinner />}
            Proceed
          </PrimaryButton>
        </Form>
      </FormikProvider>
    </div>
  );
};
