import {
  AddButton,
  OperatorButton,
  PrimaryButton,
} from "@/src/components/button/button";
import { PrimaryInput } from "@/src/components/inputs/input";
import Select from "@/src/components/select/select";
import { OnboardingCard } from "@/src/components/statCards/onBoardingCard";
import {
  BankErrors,
  OnboardingFormData,
  ServiceDataErrors,
} from "@/src/utils/formData";
import {
  bankOptions,
  CategoryOfProduct,
  closingTime,
  NumberOfEmployee,
  openingTime,
  options,
} from "@/src/utils/mockdata";
import { FieldArray, FormikErrors, useFormikContext } from "formik";
import Image from "next/image";
import { FaTrash } from "react-icons/fa";
import plus from "../../../public/onboardingIcons/plus.svg";
import successTick from "../../../public/onboardingIcons/successTick.svg";
type Props = {};

export const OnBoardingForm1 = (props: Props) => {
  const { values, handleChange, handleBlur, errors, touched, setFieldValue } =
    useFormikContext<OnboardingFormData>();

  return (
    <div className=" ">
      <p className="text-[#D0342C] text-center my-2 lg:my-4 text-[12px] lg:text-[20px] leading-[16px] lg:leading-[27px] font-bold">
        Please note that once you start the onboarding process you will need to
        finish to be fully onboarded and avoid penalties
      </p>
      <div className="grid lg:grid-cols-2 gap-3">
        <div className="w-full h-full flex-col flex">
          <PrimaryInput
            size="lg"
            variant="coloured"
            type="text"
            value={values.businessName}
            label="Name Of Business"
            placeholder="Enter Business Name"
            name="businessName"
            onChange={handleChange}
            onBlur={handleBlur}
          />
          {touched.businessName && errors.businessName && (
            <div className="text-[#D0342C] font-[400] text-[14px]">
              {errors.businessName}
            </div>
          )}
        </div>
        <div className="w-full flex-col flex">
          <PrimaryInput
            size="lg"
            value={values.businessOwnersName}
            variant="coloured"
            label="Business Owners Name"
            placeholder="Enter Business Owners Name"
            name="businessOwnersName"
            onChange={handleChange}
            onBlur={handleBlur}
          />
          {touched.businessOwnersName && errors.businessOwnersName && (
            <div className="text-[#D0342C] font-[400] text-[14px]">
              {errors.businessOwnersName}
            </div>
          )}
        </div>
        <div className="w-full h-full flex-col flex">
          <Select
            onSelect={(option: { label: string; value: string }) => {
              setFieldValue("merchantCategory", option.value);
            }}
            variant="coloured"
            value={values.merchantCategory}
            label="Merchant Category"
            placeholder="Select Merchant category"
            options={options}
            name="merchantCategory"
            onChange={handleChange}
            onBlur={handleBlur}
          />
          {touched.merchantCategory && errors.merchantCategory && (
            <div className="text-[#D0342C] font-[400] text-[14px]">
              {errors.merchantCategory}
            </div>
          )}
        </div>
        <div className="w-full flex-col flex">
          <PrimaryInput
            size="lg"
            variant="coloured"
            type="text/number"
            value={values.homeAddress}
            label="Home Address"
            placeholder="Enter Home Address"
            name="homeAddress"
            onChange={handleChange}
            onBlur={handleBlur}
          />
          {touched.homeAddress && errors.homeAddress && (
            <div className="text-[#D0342C] font-[400] text-[14px]">
              {errors.homeAddress}
            </div>
          )}
        </div>
        <div className="w-full h-full flex-col flex">
          <PrimaryInput
            size="lg"
            variant="coloured"
            type="text/number"
            value={values.merchantLocation}
            label="Merchant Location"
            placeholder="Enter Merchant Location"
            name="merchantLocation"
            onChange={handleChange}
            onBlur={handleBlur}
          />
          {touched.merchantLocation && errors.merchantLocation && (
            <div className="text-[#D0342C] font-[400] text-[14px]">
              {errors.merchantLocation}
            </div>
          )}
        </div>
        <div className="w-full flex-col flex">
          <PrimaryInput
            size="lg"
            variant="coloured"
            type="number"
            value={values.phoneNumber}
            label="Phone Number"
            placeholder="Enter Phone Number"
            name="phoneNumber"
            onChange={handleChange}
            onBlur={handleBlur}
          />
          {touched.phoneNumber && errors.phoneNumber && (
            <div className="text-[#D0342C] font-[400] text-[14px]">
              {errors.phoneNumber}
            </div>
          )}
        </div>
        <div className="w-full h-full flex-col flex">
          <PrimaryInput
            size="lg"
            variant="coloured"
            type="number"
            value={values.CAC}
            label="CAC Number"
            placeholder="Enter CAC Number"
            name="CAC"
            onChange={handleChange}
            onBlur={handleBlur}
          />
          {touched.CAC && errors.CAC && (
            <div className="text-[#D0342C] font-[400] text-[14px]">
              {errors.CAC}
            </div>
          )}
        </div>
        <div className="w-full flex-col flex">
          <PrimaryInput
            size="lg"
            variant="coloured"
            type="phone"
            value={values.businessPhoneNumber}
            label="Business Phone Number"
            placeholder="Enter Business Phone Number"
            name="businessPhoneNumber"
            onChange={handleChange}
            onBlur={handleBlur}
          />
          {touched.businessPhoneNumber && errors.businessPhoneNumber && (
            <div className="text-[#D0342C] font-[400] text-[14px]">
              {errors.businessPhoneNumber}
            </div>
          )}
        </div>
        <div className="w-full h-full flex-col flex">
          <PrimaryInput
            size="lg"
            variant="coloured"
            type="text/number"
            value={values.TIN}
            label="Tax Identification Number (TIN)"
            placeholder="Enter Tax Identification Number"
            name="TIN"
            onChange={handleChange}
            onBlur={handleBlur}
          />
          {touched.TIN && errors.TIN && (
            <div className="text-[#D0342C] font-[400] text-[14px]">
              {errors.TIN}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
export const OnboardingForm2 = (props: Props) => {
  const { values, handleChange, handleBlur, errors, touched, setFieldValue } =
    useFormikContext<OnboardingFormData>();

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
                      value={bank.accountName}
                      variant="coloured"
                      label="Account Name"
                      placeholder="Enter Account Name"
                      name={`banks.${index}.accountName`}
                      onChange={handleChange}
                      onBlur={handleBlur}
                    />
                    {touched.banks &&
                      touched.banks[index] &&
                      errors.banks &&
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
                      value={bank.accountNumber}
                      variant="coloured"
                      label="Account Number"
                      placeholder="Enter Account Number"
                      name={`banks.${index}.accountNumber`}
                      onChange={handleChange}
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
                        value={bank.selectBank}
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
            <PrimaryInput
              size="lg"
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
            <PrimaryInput
              size="lg"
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
              placeholder="Select Category"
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
              placeholder="Select Category"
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
                          setFieldValue("productCategory", option.value);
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

export const OnBoardingSuccess = (props: Props) => {
  return (
    <div className="flex flex-col h-full  font-manrope justify-center items-center w-full">
      <div
        className="flex flex-col my-[2rem]  h-full w-full items-center lg:my-6"
        // style={{ margin: "5rem 0rem 2rem 0rem" }}
      >
        <Image
          src={successTick}
          alt=""
          className="lg:w-[105px] h-[80px] w-[80px] lg:h-[105px]"
        />
      </div>

      <span className="h-auto lg:h-[56px] my-[2rem]  text-[24px] lg:text-[32px]  text-center gap-2 text-green font-bold leading-[35px] lg:leading-[44px]">
        Congratulations
        <span className="h-auto lg:h-[56px] text-[30px] lg:text-[40px] font-bold leading-[35px] lg:leading-[56px]">
          AYZ MALL
        </span>
      </span>

      <div className="lg:w-[994px] w-full  flex flex-col items-center ">
        <p className="text-text-black text-center text-[16px] leading-[18px] lg:leading-[36px] lg:text-[24px] font-[500]">
          You have been successfully onboarded, your TIN ID with your green
          certificate has been sent to your email
        </p>
        <p className="text-green font-bold text-[24px] leading-[30px] lg:text-[32px] lg:leading-[44.8px]">
          TIN ID - 1965387024
        </p>
      </div>

      <div className="flex flex-col mt-[5rem] mb-[3rem] w-fit ">
        <PrimaryButton variant="transparent">Choose Package</PrimaryButton>
      </div>

      <div className="flex flex-col gap-[2rem] lg:gap-[4rem] lg:flex-row w-full justify-center items-center ">
        <OnboardingCard
          featureText="This includes a simpler versions of:"
          title="Basic/Simple ERP Package"
          text="A Simpler versions of the ERP for a small scale business,with a maximun of 30 staff"
        />
        <OnboardingCard
          featureText="This includes a Larger versions of:"
          title="Premium/Large ERP Package"
          text="A Large versions of the ERP for a Large scale business, with 30 staff and above"
        />
      </div>
    </div>
  );
};
