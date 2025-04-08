// @ts-nocheck
import { AddButton } from "@/src/components/button/button";
import { PrimaryInput } from "@/src/components/inputs/input";
import Select from "@/src/components/select/select";
import { useDataQueries } from "@/src/hooks/useDataQueries";
import { BankErrors, OnboardingFormData } from "@/src/utils/formData";
import { notify } from "@/src/utils/function";
import {
  closingTime,
  openingTime,
  workingDaysFrom,
  workingDaysTo,
} from "@/src/utils/mockdata";
import { FieldArray, FormikErrors, useFormikContext } from "formik";
import Image from "next/image";
import { useEffect, useState } from "react";
import { FaTrash } from "react-icons/fa";
import plus from "../../../public/onboardingIcons/plus.svg";
import Spinner from "../spinner";

type Props = {
  bankOptions: { label: string; value: string }[];
  index?: number;
};

export const OnboardingForm2 = ({ bankOptions, index }: Props) => {
  const {
    values,
    handleChange,
    handleBlur,
    errors,
    touched,
    setFieldValue,
    setFieldError,
  } = useFormikContext<OnboardingFormData>();

  const bankIndex = index ?? 0;
  const { bankDetails, bankList, isBankListError } = useDataQueries();
  const [bankFetchedArray, setBankFetchedArray] = useState(
    Array(values.account_details.length).fill(false)
  );
  const [loadingBankIndex, setLoadingBankIndex] = useState<number | null>(null);
  const resetBankFields = (index: number) => {
    setFieldValue(`account_details.${index}.account_name`, "");
    setFieldValue(`account_details.${index}.__isLoading`, false);
    setLoadingBankIndex(null);
  };

  useEffect(() => {
    values.account_details.forEach((bank, index) => {
      const accountNumber = bank?.account_number;
      const bankCode = bank?.bank?.code;

      if (
        accountNumber?.length === 10 &&
        bankCode &&
        !bankFetchedArray[index]
      ) {
        console.log(`Fetching bank details for bank ${index}`);
        setLoadingBankIndex(index);
        setFieldValue(`account_details.${index}.__isLoading`, true);

        bankDetails.mutate(
          {
            account_number: accountNumber,
            bank_code: bankCode,
          },
          {
            onSuccess: (response) => {
              const { data } = response;
              if (data?.account?.accountName) {
                setFieldValue(
                  `account_details.${index}.account_name`,
                  data.account.accountName
                );
                const newBankFetchedArray = [...bankFetchedArray];
                newBankFetchedArray[index] = true;
                setBankFetchedArray(newBankFetchedArray);
                setFieldValue(`account_details.${index}.__isLoading`, false);
                setLoadingBankIndex(null);
              } else {
                notify("No account details found", { type: "error" });
                resetBankFields(index);
              }
            },
            onError: (error: any) => {
              console.error("API error:", error);
              notify(error.message || "Failed to fetch bank details", {
                type: "error",
              });
              setFieldError(
                `account_details.${index}.account_name`,
                error.message
              );
              resetBankFields(index);
            },
          }
        );
      }
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [values.account_details, setFieldValue, setFieldError, bankFetchedArray]);

  return (
    <div className="flex my-4 font-manrope flex-col justify-start items-start w-full h-auto overflow-y-auto no-scrollbar">
      <div className="flex p-3 flex-col h-full items-start justify-start w-full">
        <p className="w-full text-start items-start my-3 font-manrope font-bold text-[#050404] text-[20px] leading-[27.31px]">
          Business Account Details
        </p>
        <FieldArray name="account_details">
          {({ remove, push }) => (
            <>
              {values.account_details.map((bank, index) => (
                <div key={index} className="grid w-full gap-4">
                  <div className="grid w-full lg:grid-cols-2 gap-3">
                    <div className="w-full flex-col flex relative">
                      <PrimaryInput
                        size="lg"
                        type="text"
                        value={bank?.account_number}
                        variant="coloured"
                        label="Account Number"
                        placeholder="Enter Account Number"
                        name={`account_details.${index}.account_number`}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                          const value = e.target.value.replace(/[^0-9]/g, "");
                          // Check for duplicates
                          const isDuplicate = values.account_details.some(
                            (otherBank, otherIndex) =>
                              otherIndex !== index &&
                              otherBank.account_number === value &&
                              otherBank.bank?.code === bank.bank?.code
                          );
                          if (isDuplicate) {
                            setFieldError(
                              `account_details.${index}.account_number`,
                              "This account number and bank combination already exists"
                            );
                          }
                          setFieldValue(
                            `account_details.${index}.account_number`,
                            value
                          );
                        }}
                        onBlur={handleBlur}
                      />
                      {loadingBankIndex === index && bankDetails?.isPending && (
                        <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                          <Spinner size="size-4" />
                        </div>
                      )}
                      {touched.account_details?.[index]?.account_number &&
                        errors.account_details?.[index]?.account_number && (
                          <div className="text-[#D0342C] font-[400] text-[14px]">
                            {errors.account_details[index].account_number}
                          </div>
                        )}
                    </div>
                    <div className="w-full flex-col flex">
                      {" "}
                      <div className="w-full flex-col">
                        <Select
                          onSelect={(option: {
                            label: string;
                            value: string;
                          }) => {
                            setFieldValue(
                              `account_details.${index}.bank.name`,
                              option.label
                            );

                            setFieldValue(
                              `account_details.${index}.bank.code`,
                              option.value
                            );
                          }}
                          variant="coloured"
                          type="text"
                          value={bank?.bank?.name}
                          name={`account_details.${index}.bank`}
                          label="Select Bank"
                          placeholder="Select Bank"
                          options={bankOptions || []}
                          onBlur={handleBlur}
                          searchable={true}
                          error={
                            touched.account_details?.[index]?.bank &&
                            errors.account_details?.[index]?.bank?.name
                          }
                        />
                        {isBankListError && (
                          <div className="text-[#D0342C] font-[400] text-[14px] mt-1">
                            Failed to load bank list. Please try again later.
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {bank.account_name ? (
                    <div className="w-full bg-gray-50 p-3 rounded-md">
                      <p className="text-green-600 font-semibold">
                        Account Name: {bank.account_name}
                      </p>
                    </div>
                  ) : errors.account_details?.[index]?.account_name ? (
                    <div className="w-full bg-red-50 p-3 rounded-md">
                      <p className="text-red-600 font-semibold">
                        {errors.account_details[index].account_name}
                      </p>
                    </div>
                  ) : null}

                  <div className="flex items-center gap-3 mt-2">
                    {values.account_details.length > 1 && (
                      <button
                        type="button"
                        onClick={() => remove(index)}
                        className="flex gap-2 items-center text-red-500 border-[1px] border-red-500 lg:h-[3rem] h-[2.5rem] px-[20px] w-fit rounded-md"
                      >
                        <FaTrash /> Remove
                      </button>
                    )}
                    {index === values.account_details.length - 1 && (
                      <AddButton
                        onClick={() =>
                          push({
                            accountName: "",
                            accountNumber: "",
                            selectBank: "",
                          })
                        }
                      >
                        <div className="flex flex-row items-center gap-2">
                          <Image src={plus} alt="plus" /> Add Another Bank
                        </div>
                      </AddButton>
                    )}
                  </div>
                  {index !== values.account_details.length - 1 && (
                    <hr className="w-full my-4 border-gray-200" />
                  )}
                </div>
              ))}
            </>
          )}
        </FieldArray>
      </div>
      <div className="flex p-3 flex-col items-start justify-start w-full ">
        <p className="w-full text-start items-start my-3 font-manrope font-[700] text-[#050404] text-[20px] leading-[27.31px]">
          Identification Details
        </p>
        <div className="grid w-full lg:grid-cols-2 gap-3">
          <div className="w-full flex-col flex">
            <PrimaryInput
              variant="coloured"
              name="nin"
              label="NIN Number"
              placeholder="Enter NIN"
              type="number"
              value={values.nin}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {touched.nin && errors.nin && (
              <div className="text-[#D0342C] font-[400] text-[14px]">
                {errors.nin}
              </div>
            )}
          </div>
          <div className="w-full flex-col flex">
            <PrimaryInput
              variant="coloured"
              name="bvn"
              label="BVN Number"
              placeholder="Enter BVN"
              type="number"
              value={values.bvn}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {touched.bvn && errors.bvn && (
              <div className="text-[#D0342C] font-[400] text-[14px]">
                {errors.bvn}
              </div>
            )}
          </div>
        </div>
      </div>
      <div className="flex p-3 flex-col items-start justify-start w-full space-y-4">
        <p className="w-full text-start items-start font-manrope font-[700] text-[#050404] text-[20px] leading-[27.31px]">
          Business Working Days
        </p>
        <div className="grid w-full lg:grid-cols-2 gap-3">
          <div className="w-full flex-col flex">
            <Select
              options={workingDaysFrom}
              onSelect={(option: { label: string; value: string }) => {
                setFieldValue("work_period.day_from", option.value);
              }}
              type="text/number"
              value={values.work_period.day_from}
              variant="coloured"
              label="Days (from)"
              placeholder="Select first working day"
              name="work_period.day_from"
              onChange={handleChange}
              onBlur={handleBlur}
            />

            {touched.work_period?.day_from && errors.work_period?.day_from && (
              <div className="text-[#D0342C] font-[400] text-[14px]">
                {errors.work_period?.day_from}
              </div>
            )}
          </div>

          <div className="w-full flex-col flex">
            <Select
              options={workingDaysTo}
              onSelect={(option: { label: string; value: string }) => {
                setFieldValue("work_period.day_to", option.value);
              }}
              variant="coloured"
              type="text/number"
              value={values.work_period.day_to}
              label="Days (To)"
              placeholder="Select last working day"
              name="work_period.day_to"
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {touched.work_period?.day_to && errors.work_period?.day_to && (
              <div className="text-[#D0342C] font-[400] text-[14px]">
                {errors.work_period?.day_to}
              </div>
            )}
          </div>

          <div className="w-full flex-col flex">
            <Select
              onSelect={(option: { label: string; value: string }) => {
                setFieldValue("work_period.open_time", option.value);
              }}
              variant="coloured"
              label="Opening Time"
              placeholder="Select Opening Time"
              type="text/number"
              name="work_period.open_time"
              value={values.work_period.open_time}
              options={openingTime}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {touched.work_period?.open_time &&
              errors.work_period?.open_time && (
                <div className="text-[#D0342C] font-[400] text-[14px]">
                  {errors.work_period?.open_time}
                </div>
              )}
          </div>

          <div className="w-full flex-col flex">
            <Select
              onSelect={(option: { label: string; value: string }) => {
                setFieldValue("work_period.close_time", option.value);
              }}
              variant="coloured"
              name="work_period.close_time"
              label="Closing Time"
              placeholder="Select Closing Time"
              type="text/number"
              value={values.work_period.close_time}
              options={closingTime}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {touched.work_period?.close_time &&
              errors.work_period?.close_time && (
                <div className="text-[#D0342C] font-[400] text-[14px]">
                  {errors.work_period?.close_time}
                </div>
              )}
          </div>
        </div>

        <div className="w-full items-start flex flex-col">
          <div className="w-full flex-col flex">
            <PrimaryInput
              variant="coloured"
              name="number_of_staff"
              label="Number of Staff"
              placeholder="Enter Number of Staff"
              type="number"
              value={values.number_of_staff}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {touched.number_of_staff && errors.number_of_staff && (
              <div className="text-[#D0342C] font-[400] text-[14px]">
                {errors.number_of_staff}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
