import { AddButton, OperatorButton } from "@/src/components/button/button";
import { PrimaryInput } from "@/src/components/inputs/input";
import Select from "@/src/components/select/select";
import { useDataQueries } from "@/src/hooks/useDataQueries";
import {
  BankErrors,
  OnboardingFormData,
  ServiceDataErrors,
} from "@/src/utils/formData";
import {
  CategoryOfProduct,
  closingTime,
  NumberOfEmployee,
  openingTime,
  workingDaysFrom,
  workingDaysTo,
} from "@/src/utils/mockdata";
import { FieldArray, FormikErrors, useFormikContext } from "formik";
import Image from "next/image";
import { useEffect } from "react";
import { FaTrash } from "react-icons/fa";
import plus from "../../../public/onboardingIcons/plus.svg";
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

  const { bankDetails } = useDataQueries();
  const bankIndex = index ?? 0;
  const bank = values.banks[bankIndex];
  useEffect(() => {
    values.banks.forEach((bank, index) => {
      if (bank?.selectBank && bank?.accountNumber?.length === 10) {
        bankDetails.mutate(
          {
            account_number: bank?.accountNumber,
            bank_code: bank?.selectBank,
          },
          {
            onSuccess: (response) => {
              const { data } = response;
              if (data && data.account && data.account.accountName) {
                setFieldValue(
                  `banks.${index}.accountName`,
                  data?.account?.accountName
                );
              }
            },
            onError: (error) => {
              console.error("API error:", error);
              setFieldError(`banks.${index}.accountName`, error.message);
            },
          }
        );
      }
    });
  }, [values.banks, setFieldValue, setFieldError]);

  return (
    <div className="flex font-manrope flex-col justify-start items-start w-full h-full">
      <div className="flex p-3 flex-col h-full items-start justify-start w-full  ">
        <p className="w-full text-start items-start my-3 font-manrope font-bold text-[#050404] text-[20px] leading-[27.31px]">
          Business Account Details
        </p>
        <FieldArray name="banks">
          {({ remove, push }) => (
            <>
              {values.banks.map((bank, index) => (
                <div key={index} className="grid w-full lg:grid-cols-2 gap-3">
                  <div className="w-full flex-col flex">
                    <PrimaryInput
                      size="lg"
                      type="text"
                      value={bank?.accountName}
                      disabled={true}
                      variant="coloured"
                      label="Account Name"
                      placeholder="Enter Account Name"
                      name={`banks.${index}.accountName`}
                      onChange={handleChange}
                      onBlur={handleBlur}
                    />

                    {errors.banks &&
                      typeof errors.banks === "object" &&
                      (errors.banks as FormikErrors<BankErrors[]>)[index]
                        ?.accountName && (
                        <div className="text-[#D0342C] font-[400] text-[14px]">
                          {
                            (errors.banks as FormikErrors<BankErrors[]>)[index]
                              ?.accountName
                          }
                        </div>
                      )}
                  </div>
                  <div className="w-full flex-col flex">
                    <PrimaryInput
                      size="lg"
                      type="text"
                      value={bank?.accountNumber}
                      variant="coloured"
                      label="Account Number"
                      placeholder="Enter Account Number"
                      name={`banks.${index}.accountNumber`}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                        const value = e.target.value.replace(/[^0-9]/g, "");
                        setFieldValue(`banks.${index}.accountNumber`, value);
                      }}
                      onBlur={handleBlur}
                    />
                    {touched.banks &&
                      touched.banks[index] &&
                      errors.banks &&
                      typeof errors.banks === "object" &&
                      (errors.banks as FormikErrors<BankErrors[]>)[index]
                        ?.accountNumber && (
                        <div className="text-[#D0342C] font-[400] text-[14px]">
                          {
                            (errors.banks as FormikErrors<BankErrors[]>)[index]
                              ?.accountNumber
                          }
                        </div>
                      )}
                  </div>
                  <div className="col-span-2 grid w-full lg:grid-cols-2 gap-3">
                    <div className="w-full flex-col flex">
                      <Select
                        onSelect={(option: {
                          label: string;
                          value: string;
                        }) => {
                          setFieldValue(
                            `banks.${index}.selectBank`,
                            option.value
                          );
                        }}
                        value={bank?.selectBank}
                        variant="coloured"
                        type="text"
                        name={`banks.${index}.selectBank`}
                        label="Select Bank"
                        placeholder="Select Bank"
                        options={bankOptions}
                        onChange={handleChange}
                        onBlur={handleBlur}
                      />
                      {touched.banks &&
                        touched.banks[index] &&
                        errors.banks &&
                        typeof errors.banks === "object" &&
                        (errors.banks as FormikErrors<BankErrors[]>)[index]
                          ?.selectBank && (
                          <div className="text-[#D0342C] font-[400] text-[14px]">
                            {
                              (errors.banks as FormikErrors<BankErrors[]>)[
                                index
                              ]?.selectBank
                            }
                          </div>
                        )}
                    </div>
                    <div className="flex gap-2">
                      {values.banks.length > 1 && (
                        <button
                          type="button"
                          onClick={() => remove(index)}
                          className="flex gap-2 items-center mt-5 text-green border-[1px] border-green lg:h-[3.5rem] h-[3rem]  px-[40px] w-fit rounded-md"
                        >
                          <FaTrash className="text-red-500" /> Remove
                        </button>
                      )}
                      {index === values.banks.length - 1 && (
                        <AddButton
                          onClick={() =>
                            push({
                              accountName: "",
                              accountNumber: "",
                              selectBank: "",
                            })
                          }
                        >
                          <div className="flex flex-row w-full gap-3">
                            <Image src={plus} alt="plus" /> Add Another Bank
                          </div>
                        </AddButton>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </>
          )}
        </FieldArray>
      </div>
      <div className="flex p-3 flex-col items-start justify-start w-full ">
        <p className="w-full text-start items-start my-3 font-manrope font-[700] text-[#050404] text-[20px] leading-[27.31px]">
          Business Working Days
        </p>
        <div className="grid w-full lg:grid-cols-2 gap-3">
          <div className="w-full flex-col flex">
            <Select
              options={workingDaysFrom}
              onSelect={(option: { label: string; value: string }) => {
                setFieldValue("workingDaysFrom", option.value);
              }}
              type="text/number"
              value={values.workingDaysFrom}
              variant="coloured"
              label="Days (from)"
              placeholder="Monday"
              name="workingDaysFrom"
              onChange={handleChange}
              onBlur={handleBlur}
            />

            {touched.workingDaysFrom && errors.workingDaysFrom && (
              <div className="text-[#D0342C] font-[400] text-[14px]">
                {errors.workingDaysFrom}
              </div>
            )}
          </div>

          <div className="w-full flex-col flex">
            <Select
              options={workingDaysTo}
              onSelect={(option: { label: string; value: string }) => {
                setFieldValue("workingDaysTo", option.value);
              }}
              variant="coloured"
              type="text/number"
              value={values.workingDaysTo}
              label="Days (To)"
              placeholder="Friday"
              name="workingDaysTo"
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {touched.workingDaysTo && errors.workingDaysTo && (
              <div className="text-[#D0342C] font-[400] text-[14px]">
                {errors.workingDaysTo}
              </div>
            )}
          </div>

          <div className="w-full flex-col flex">
            <Select
              onSelect={(option: { label: string; value: string }) => {
                setFieldValue("openingTimeFrom", option.value);
              }}
              variant="coloured"
              label="Opening Time"
              placeholder="Opening Time"
              type="text/number"
              name="openingTimeFrom"
              value={values.openingTimeFrom}
              options={openingTime}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {touched.openingTimeFrom && errors.openingTimeFrom && (
              <div className="text-[#D0342C] font-[400] text-[14px]">
                {errors.openingTimeFrom}
              </div>
            )}
          </div>

          <div className="w-full flex-col flex">
            <Select
              onSelect={(option: { label: string; value: string }) => {
                setFieldValue("openingTimeTo", option.value);
              }}
              variant="coloured"
              name="openingTimeTo"
              label="Closing Time"
              placeholder="Closing Time"
              type="text/number"
              value={values.openingTimeTo}
              options={closingTime}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {touched.openingTimeTo && errors.openingTimeTo && (
              <div className="text-[#D0342C] font-[400] text-[14px]">
                {errors.openingTimeTo}
              </div>
            )}
          </div>
        </div>
        <div className="w-full items-start flex flex-col">
          <div className="w-full flex-col flex">
            <Select
              onSelect={(option: { label: string; value: string }) => {
                setFieldValue("NumberOfEmployee", option.value);
              }}
              variant="coloured"
              name="NumberOfEmployee"
              label="Number of employee (Staff)"
              placeholder="88 Staff"
              options={NumberOfEmployee}
              type="text/number"
              value={values.NumberOfEmployee}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {touched.NumberOfEmployee && errors.NumberOfEmployee && (
              <div className="text-[#D0342C] font-[400] text-[14px]">
                {errors.NumberOfEmployee}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="flex p-3 flex-col items-start justify-start w-full  ">
        <p className="w-full text-start items-start my-3 font-manrope font-[700] text-[#050404] text-[20px] leading-[27.31px]">
          Product /Service Details
        </p>

        <FieldArray name="services">
          {({ remove, push }) => (
            <>
              {values.services.map((service, index) => (
                <div key={index} className="flex flex-col w-full gap-2">
                  <div className="grid w-full lg:grid-cols-2 gap-3">
                    <div className="w-full flex-col flex">
                      <PrimaryInput
                        size="lg"
                        variant="coloured"
                        label="Product/Service Name"
                        placeholder="product Name"
                        type="text"
                        value={service.productName}
                        name={`services.${index}.productName`}
                        onChange={handleChange}
                        onBlur={handleBlur}
                      />

                      {touched.services &&
                        touched.services[index] &&
                        errors.services &&
                        typeof errors.services === "object" &&
                        (errors.services as FormikErrors<ServiceDataErrors[]>)[
                          index
                        ]?.productName && (
                          <div className="text-[#D0342C] font-[400] text-[14px]">
                            {
                              (
                                errors.services as FormikErrors<
                                  ServiceDataErrors[]
                                >
                              )[index]?.productName
                            }
                          </div>
                        )}
                    </div>

                    <div className="w-full flex-col flex">
                      <PrimaryInput
                        size="lg"
                        variant="coloured"
                        label="Item Description"
                        placeholder="Description"
                        type="text"
                        value={service.itemsDescription}
                        name={`services.${index}.itemsDescription`}
                        onChange={handleChange}
                        onBlur={handleBlur}
                      />

                      {touched.services &&
                        touched.services[index] &&
                        errors.services &&
                        typeof errors.services === "object" &&
                        (errors.services as FormikErrors<ServiceDataErrors[]>)[
                          index
                        ]?.itemsDescription && (
                          <div className="text-[#D0342C] font-[400] text-[14px]">
                            {
                              (
                                errors.services as FormikErrors<
                                  ServiceDataErrors[]
                                >
                              )[index]?.itemsDescription
                            }
                          </div>
                        )}
                    </div>

                    <div className="w-full flex-col flex-[50%] flex">
                      <Select
                        onSelect={(option: {
                          label: string;
                          value: string;
                        }) => {
                          setFieldValue(
                            `services.${index}.productCategory`,
                            option.value
                          );
                        }}
                        variant="coloured"
                        label="Category of Product/ Service"
                        placeholder="Select Category"
                        type="text"
                        name={`services.${index}.productCategory`}
                        value={service.productCategory}
                        options={CategoryOfProduct}
                        onChange={handleChange}
                        onBlur={handleBlur}
                      />

                      {touched.services &&
                        touched.services[index] &&
                        errors.services &&
                        typeof errors.services === "object" &&
                        (errors.services as FormikErrors<ServiceDataErrors[]>)[
                          index
                        ]?.productCategory && (
                          <div className="text-[#D0342C] font-[400] text-[14px]">
                            {
                              (
                                errors.services as FormikErrors<
                                  ServiceDataErrors[]
                                >
                              )[index]?.productCategory
                            }
                          </div>
                        )}
                    </div>

                    <div className="flex  flex-col items-start">
                      <p className="font-400 text-[15px] leading-[22.4px] mb-3  text-text-black">
                        Quantity (Number of Product/Services available)
                      </p>

                      <div className="w-full flex-col flex">
                        <div className="flex flex-row mb-2">
                          <OperatorButton variant="transparent">
                            -
                          </OperatorButton>
                          <input
                            type="number"
                            name={`services.${index}.quantityOfProduct`}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            value={service.quantityOfProduct}
                            className=" w-[20px] h-[35px] lg:h-[48px] border-y border-y-gray shadow-sm bg-white text-gray "
                          />
                          <OperatorButton variant="green">+</OperatorButton>
                        </div>

                        {touched.services &&
                          touched.services[index] &&
                          errors.services &&
                          typeof errors.services === "object" &&
                          (
                            errors.services as FormikErrors<ServiceDataErrors[]>
                          )[index]?.quantityOfProduct && (
                            <div className="text-[#D0342C] font-[400] text-[14px]">
                              {
                                (
                                  errors.services as FormikErrors<
                                    ServiceDataErrors[]
                                  >
                                )[index]?.quantityOfProduct
                              }
                            </div>
                          )}
                      </div>
                    </div>
                  </div>

                  <div className="flex-col flex gap-2 w-full">
                    <div className="col-span-2 grid w-full lg:grid-cols-2 gap-3">
                      <div className="w-full flex-col flex">
                        <PrimaryInput
                          size="lg"
                          variant="coloured"
                          type="text/number"
                          value={service.pricePerRate}
                          label="Price/Rate (per item in naira)"
                          placeholder="Enter Price/ Rate"
                          name={`services.${index}.pricePerRate`}
                          onChange={handleChange}
                          onBlur={handleBlur}
                        />
                        {touched.services &&
                          touched.services[index] &&
                          errors.services &&
                          typeof errors.services === "object" &&
                          (
                            errors.services as FormikErrors<ServiceDataErrors[]>
                          )[index]?.pricePerRate && (
                            <div className="text-[#D0342C] font-[400] text-[14px]">
                              {
                                (
                                  errors.services as FormikErrors<
                                    ServiceDataErrors[]
                                  >
                                )[index]?.pricePerRate
                              }
                            </div>
                          )}
                      </div>

                      <div className="w-full flex-col flex">
                        <PrimaryInput
                          size="lg"
                          variant="coloured"
                          type="text/number"
                          value={service.discountedPrice}
                          label="DIscounted Price/Rate (per item in NAira)"
                          placeholder="Enter Price/ Rate"
                          name={`services.${index}.discountedPrice`}
                          onChange={handleChange}
                          onBlur={handleBlur}
                        />

                        {touched.services &&
                          touched.services[index] &&
                          errors.services &&
                          typeof errors.services === "object" &&
                          (
                            errors.services as FormikErrors<ServiceDataErrors[]>
                          )[index]?.discountedPrice && (
                            <div className="text-[#D0342C] font-[400] text-[14px]">
                              {
                                (
                                  errors.services as FormikErrors<
                                    ServiceDataErrors[]
                                  >
                                )[index]?.discountedPrice
                              }
                            </div>
                          )}
                      </div>
                    </div>
                    <div className="flex gap-2 w-full justify-center items-end mt-3">
                      {values.services.length > 1 && (
                        <button
                          type="button"
                          onClick={() => remove(index)}
                          className="flex gap-2 items-center mt-5 text-green border-[1px] border-green lg:h-[3.5rem] h-[3rem]  px-[40px] w-fit rounded-md"
                        >
                          <FaTrash className="text-red-500" /> Remove
                        </button>
                      )}
                      {index === values.services.length - 1 && (
                        <AddButton onClick={() => push({})}>
                          <div className="flex flex-row w-full gap-3">
                            <Image src={plus} alt="plus" /> Add Another Product/
                            Service
                          </div>
                        </AddButton>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </>
          )}
        </FieldArray>
      </div>
    </div>
  );
};
