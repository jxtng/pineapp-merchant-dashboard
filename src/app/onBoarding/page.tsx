"use client";
import { OnBoardingResponse } from "@/src/api/types";
import logo from "@/src/assets/newOnboarlogo.svg";
import { PrimaryButton } from "@/src/components/button/button";
import { OnBoardingLayout } from "@/src/components/layouts/onBoardingLayout";
import Modal, { useModal } from "@/src/components/modals/modal";
import { ModalCard } from "@/src/components/modals/modalCard";
import { OnBoardingForm1 } from "@/src/components/onBoarding/onBoarding1";
import { OnboardingForm2 } from "@/src/components/onBoarding/onBoarding2";
import { OnBoardingSuccess } from "@/src/components/onBoarding/onBoarding3";
import useAuth from "@/src/hooks/auth/useAuth";
import { useDataQueries } from "@/src/hooks/useDataQueries";
import { businessNameAtom } from "@/src/store/uiAtoms";
import { formDataAtom, OnboardingFormData } from "@/src/utils/formData";
import {
  formValidationSchema1,
  formValidationSchema2,
} from "@/src/utils/validations";
import { Form, Formik } from "formik";
import { useAtomValue, useSetAtom } from "jotai";
import { useState } from "react";

export default function OnboardingPage() {
  const setBusinessName = useSetAtom(businessNameAtom);
  const formData = useAtomValue(formDataAtom);
  const [currentStep, setCurrentStep] = useState(0);
  const { isOpen, openModal, closeModal } = useModal();
  const { onBoardingMutation } = useAuth();
  const [responseData, setResponseData] = useState<OnBoardingResponse | null>(
    null
  );

  const handleSubmit = async (values: OnboardingFormData) => {
    // Ensure the required fields are sent as strings
    const payload = {
      ...values,
      nin: values.nin.toString(),
      bvn: values.bvn.toString(),
      cac: values.cac.toString(),
      number_of_staff: values.number_of_staff.toString(),
      phone_number: values.phone_number.toString(),
      tin: values.tin.toString(),
      business_phone: values.business_phone.toString(),
    };

    try {
      const response = await onBoardingMutation.mutateAsync(payload);
      setResponseData(response);
      nextStep();
    } catch (error) {
      console.error("Submission error:", error);
    }
  };
  const nextStep = () => setCurrentStep((prev) => prev + 1);

  const getValidationSchema = () => {
    switch (currentStep) {
      case 0:
        return formValidationSchema1;
      case 1:
        return formValidationSchema2;
      default:
        return undefined;
    }
  };

  const handleNextClick = async (
    validateForm: any,
    setTouched: any,
    values: OnboardingFormData
  ) => {
    const errors = await validateForm(values);
    if (Object.keys(errors).length === 0) {
      if (currentStep === 0) {
        openModal();
        setBusinessName(values.name.split(" ").join("_"));
      } else {
        if (currentStep === 1) await handleSubmit(values);
      }
    } else {
      setTouched(errors);
    }
  };

  const handleModalConfirm = () => {
    closeModal();
    nextStep();
  };

  const { bankList, merchantCategoryList } = useDataQueries();

  const bankOptions =
    bankList?.banks?.map((bank: any) => ({
      label: bank.name,
      value: bank.code,
    })) || [];

  const merchantCategoryOptions = [
    ...(merchantCategoryList?.categories?.map((category: any) => ({
      label: category.name,
      value: category._id,
    })) || []),
    { label: "Others", value: "others" },
  ];

  return (
    <OnBoardingLayout logo={logo}>
      <Formik
        initialValues={formData}
        validationSchema={getValidationSchema()}
        onSubmit={handleSubmit}
      >
        {({ validateForm, setTouched, values }) => (
          <Form className="w-full items-center">
            {currentStep === 0 && (
              <OnBoardingForm1
                merchantCategoryOptions={merchantCategoryOptions}
              />
            )}
            {currentStep === 1 && <OnboardingForm2 bankOptions={bankOptions} />}
            {currentStep === 2 && <OnBoardingSuccess data={responseData} />}
            <div className="flex gap-2">
              {currentStep === 1 && (
                <div className="flex justify-end px-[4%] mt-4 w-full items-center ">
                  <PrimaryButton
                    type="button"
                    variant="transparent"
                    onClick={() => setCurrentStep((prev) => prev - 1)}
                    className="btn btn-primary z-30 lg:h-14 h-12"
                  >
                    Back
                  </PrimaryButton>
                </div>
              )}
              {currentStep <= 1 && (
                <div className="flex justify-end px-[4%] mt-4 w-full items-center ">
                  <PrimaryButton
                    type="button"
                    variant="green"
                    onClick={() =>
                      handleNextClick(validateForm, setTouched, values)
                    }
                    className="btn btn-primary z-30 lg:h-14 h-12"
                  >
                    {currentStep < 1 ? "Click to Proceed" : "Proceed"}
                  </PrimaryButton>
                </div>
              )}
            </div>
          </Form>
        )}
      </Formik>
      {currentStep === 0 && isOpen && (
        <Modal isOpen={isOpen}>
          <ModalCard onContinue={handleModalConfirm} onCancel={closeModal} />
        </Modal>
      )}
    </OnBoardingLayout>
  );
}
