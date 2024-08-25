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
  const bank = values.account_details[bankIndex];
  useEffect(() => {
    values.account_details.forEach((bank, index) => {
      if (bank?.bank && bank?.account_number?.length === 10) {
        bankDetails.mutate(
          {
            account_number: bank?.account_number,
            bank_code: bank?.bank,
          },
          {
            onSuccess: (response) => {
              const { data } = response;
              if (data && data.account && data.account.accountName) {
                setFieldValue(
                  `account_details.${index}.account_name`,
                  data?.account?.accountName
                );
              }
            },
            onError: (error) => {
              console.error("API error:", error);
              setFieldError(
                `account_details.${index}.account_name`,
                error.message
              );
            },
          }
        );
      }
    });
  }, [values.account_details, setFieldValue, setFieldError]);

  return (
    <div className="flex font-manrope flex-col justify-start items-start w-full h-full">
      <div className="flex p-3 flex-col h-full items-start justify-start w-full  ">
        <p className="w-full text-start items-start my-3 font-manrope font-bold text-[#050404] text-[20px] leading-[27.31px]">
          Business Account Details
        </p>
        <FieldArray name="account_details">
          {({ remove, push }) => (
            <>
              {values.account_details.map((bank, index) => (
                <div key={index} className="grid w-full lg:grid-cols-2 gap-3">
                  <div className="w-full flex-col flex">
                    <PrimaryInput
                      size="lg"
                      type="text"
                      value={bank?.account_name}
                      disabled={true}
                      variant="coloured"
                      label="Account Name"
                      placeholder="Enter Account Name"
                      name={`account_details.${index}.account_name`}
                      onChange={handleChange}
                      onBlur={handleBlur}
                    />

                    {errors.account_details &&
                      typeof errors.account_details === "object" &&
                      (errors.account_details as FormikErrors<BankErrors[]>)[
                        index
                      ]?.account_name && (
                        <div className="text-[#D0342C] font-[400] text-[14px]">
                          {
                            (
                              errors.account_details as FormikErrors<
                                BankErrors[]
                              >
                            )[index]?.account_name
                          }
                        </div>
                      )}
                  </div>
                  <div className="w-full flex-col flex">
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
                        setFieldValue(
                          `account_details.${index}.account_number`,
                          value
                        );
                      }}
                      onBlur={handleBlur}
                    />
                    {touched.account_details &&
                      touched.account_details[index] &&
                      errors.account_details &&
                      typeof errors.account_details === "object" &&
                      (errors.account_details as FormikErrors<BankErrors[]>)[
                        index
                      ]?.account_number && (
                        <div className="text-[#D0342C] font-[400] text-[14px]">
                          {
                            (
                              errors.account_details as FormikErrors<
                                BankErrors[]
                              >
                            )[index]?.account_number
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
                            `account_details.${index}.bank`,
                            option.value
                          );
                        }}
                        value={bank?.bank}
                        variant="coloured"
                        type="text"
                        name={`account_details.${index}.bank`}
                        label="Select Bank"
                        placeholder="Select Bank"
                        options={bankOptions || []}
                        onChange={handleChange}
                        onBlur={handleBlur}
                      />
                      {touched.account_details &&
                        touched.account_details[index] &&
                        errors.account_details &&
                        typeof errors.account_details === "object" &&
                        (errors.account_details as FormikErrors<BankErrors[]>)[
                          index
                        ]?.bank && (
                          <div className="text-[#D0342C] font-[400] text-[14px]">
                            {
                              (
                                errors.account_details as FormikErrors<
                                  BankErrors[]
                                >
                              )[index]?.bank
                            }
                          </div>
                        )}
                    </div>
                    <div className="flex gap-2">
                      {values.account_details.length > 1 && (
                        <button
                          type="button"
                          onClick={() => remove(index)}
                          className="flex gap-2 items-center mt-5 text-green border-[1px] border-green lg:h-[3.5rem] h-[3rem]  px-[40px] w-fit rounded-md"
                        >
                          <FaTrash className="text-red-500" /> Remove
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
                setFieldValue("work_period.day_from", option.value);
              }}
              type="text/number"
              value={values.work_period.day_from}
              variant="coloured"
              label="Days (from)"
              placeholder="Monday"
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
              placeholder="Friday"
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
              placeholder="Opening Time"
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
              placeholder="Closing Time"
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
            <Select
              onSelect={(option: { label: string; value: string }) => {
                setFieldValue("employee", option.value);
              }}
              variant="coloured"
              name="employee"
              label="Number of employee (Staff)"
              placeholder="88 Staff"
              options={NumberOfEmployee}
              type="text/number"
              value={values.employee}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {touched.employee && errors.employee && (
              <div className="text-[#D0342C] font-[400] text-[14px]">
                {errors.employee}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="flex p-3 flex-col items-start justify-start w-full  ">
        <p className="w-full text-start items-start my-3 font-manrope font-[700] text-[#050404] text-[20px] leading-[27.31px]">
          Product /Service Details
        </p>

        <FieldArray name="products">
          {({ remove, push }) => (
            <>
              {values.products.map((product, index) => (
                <div key={index} className="flex flex-col w-full gap-2">
                  <div className="grid w-full lg:grid-cols-2 gap-3">
                    <div className="w-full flex-col flex">
                      <PrimaryInput
                        size="lg"
                        variant="coloured"
                        label="Product/Service Name"
                        placeholder="product Name"
                        type="text"
                        value={product.name}
                        name={`products.${index}.name`}
                        onChange={handleChange}
                        onBlur={handleBlur}
                      />

                      {touched.products &&
                        touched.products[index] &&
                        errors.products &&
                        typeof errors.products === "object" &&
                        (errors.products as FormikErrors<ServiceDataErrors[]>)[
                          index
                        ]?.name && (
                          <div className="text-[#D0342C] font-[400] text-[14px]">
                            {
                              (
                                errors.products as FormikErrors<
                                  ServiceDataErrors[]
                                >
                              )[index]?.name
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
                        value={product.description}
                        name={`products.${index}.description`}
                        onChange={handleChange}
                        onBlur={handleBlur}
                      />

                      {touched.products &&
                        touched.products[index] &&
                        errors.products &&
                        typeof errors.products === "object" &&
                        (errors.products as FormikErrors<ServiceDataErrors[]>)[
                          index
                        ]?.description && (
                          <div className="text-[#D0342C] font-[400] text-[14px]">
                            {
                              (
                                errors.products as FormikErrors<
                                  ServiceDataErrors[]
                                >
                              )[index]?.description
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
                            `products.${index}.product_category`,
                            option.value
                          );
                        }}
                        variant="coloured"
                        label="Category of Product/ product"
                        placeholder="Select Category"
                        type="text"
                        name={`products.${index}.product_category`}
                        value={product.product_category}
                        options={CategoryOfProduct}
                        onChange={handleChange}
                        onBlur={handleBlur}
                      />

                      {touched.products &&
                        touched.products[index] &&
                        errors.products &&
                        typeof errors.products === "object" &&
                        (errors.products as FormikErrors<ServiceDataErrors[]>)[
                          index
                        ]?.product_category && (
                          <div className="text-[#D0342C] font-[400] text-[14px]">
                            {
                              (
                                errors.products as FormikErrors<
                                  ServiceDataErrors[]
                                >
                              )[index]?.product_category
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
                            name={`products.${index}.quantity`}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            value={product.quantity}
                            className=" lg:w-[40px] h-[35px] lg:h-[48px] border-y border-y-gray shadow-sm bg-white text-gray "
                          />
                          <OperatorButton variant="green">+</OperatorButton>
                        </div>

                        {touched.products &&
                          touched.products[index] &&
                          errors.products &&
                          typeof errors.products === "object" &&
                          (
                            errors.products as FormikErrors<ServiceDataErrors[]>
                          )[index]?.quantity && (
                            <div className="text-[#D0342C] font-[400] text-[14px]">
                              {
                                (
                                  errors.products as FormikErrors<
                                    ServiceDataErrors[]
                                  >
                                )[index]?.quantity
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
                          value={product.price}
                          label="Price/Rate (per item in naira)"
                          placeholder="Enter Price/ Rate"
                          name={`products.${index}.price`}
                          onChange={handleChange}
                          onBlur={handleBlur}
                        />
                        {touched.products &&
                          touched.products[index] &&
                          errors.products &&
                          typeof errors.products === "object" &&
                          (
                            errors.products as FormikErrors<ServiceDataErrors[]>
                          )[index]?.price && (
                            <div className="text-[#D0342C] font-[400] text-[14px]">
                              {
                                (
                                  errors.products as FormikErrors<
                                    ServiceDataErrors[]
                                  >
                                )[index]?.price
                              }
                            </div>
                          )}
                      </div>

                      <div className="w-full flex-col flex">
                        <PrimaryInput
                          size="lg"
                          variant="coloured"
                          type="text/number"
                          value={product.discount}
                          label="DIscounted Price/Rate (per item in NAira)"
                          placeholder="Enter Price/ Rate"
                          name={`products.${index}.discount`}
                          onChange={handleChange}
                          onBlur={handleBlur}
                        />

                        {touched.products &&
                          touched.products[index] &&
                          errors.products &&
                          typeof errors.products === "object" &&
                          (
                            errors.products as FormikErrors<ServiceDataErrors[]>
                          )[index]?.discount && (
                            <div className="text-[#D0342C] font-[400] text-[14px]">
                              {
                                (
                                  errors.products as FormikErrors<
                                    ServiceDataErrors[]
                                  >
                                )[index]?.discount
                              }
                            </div>
                          )}
                      </div>
                    </div>
                    <div className="flex gap-2 w-full justify-center items-end mt-3">
                      {values.products.length > 1 && (
                        <button
                          type="button"
                          onClick={() => remove(index)}
                          className="flex gap-2 items-center mt-5 text-green border-[1px] border-green lg:h-[3.5rem] h-[3rem]  px-[40px] w-fit rounded-md"
                        >
                          <FaTrash className="text-red-500" /> Remove
                        </button>
                      )}
                      {index === values.products.length - 1 && (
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
