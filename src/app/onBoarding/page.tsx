"use client";
import logo from "@/src/assets/logo.png";
import { PrimaryButton } from "@/src/components/button/button";
import { OnBoardingLayout } from "@/src/components/layouts/onBoardingLayout";
import Modal, { useModal } from "@/src/components/modals/modal";
import { ModalCard } from "@/src/components/modals/modalCard";
import {
  OnBoardingForm1,
  OnboardingForm2,
  OnBoardingSuccess,
} from "@/src/components/onBoarding/onBoarding1";
import { formDataAtom, OnboardingFormData } from "@/src/utils/formData";
import {
  formValidationSchema1,
  formValidationSchema2,
} from "@/src/utils/validations";
import { Form, Formik, FormikHelpers } from "formik";
import { useAtom } from "jotai";
import { useState } from "react";

export default function OnboardingPage() {
  const [formData, setFormData] = useAtom(formDataAtom);
  const [currentStep, setCurrentStep] = useState(0);
  const { isOpen, openModal, closeModal } = useModal();

  const handleSubmit = (
    values: OnboardingFormData,
    actions: FormikHelpers<OnboardingFormData>
  ) => {
    console.log("Form submitted with values:", values);
    setFormData(values);
    actions.setSubmitting(false);
    nextStep();
  };

  const nextStep = () => setCurrentStep((prev) => prev + 1);

  const getValidationSchema = () => {
    switch (currentStep) {
      case 0:
        return formValidationSchema1;
      case 1:
        return formValidationSchema2;
      default:
        return formValidationSchema1;
    }
  };

  const handleNextClick = async (
    validateForm: any,
    setTouched: any,
    values: OnboardingFormData
  ) => {
    const errors = await validateForm(values);
    console.log("Validation errors:", errors);
    if (Object.keys(errors).length === 0) {
      if (currentStep === 0) {
        openModal();
      } else {
        nextStep();
      }
    } else {
      setTouched(errors);
    }
  };

  const handleModalConfirm = () => {
    closeModal();
    nextStep();
  };

  return (
    <OnBoardingLayout logo={logo}>
      <Formik
        initialValues={formData}
        validationSchema={getValidationSchema()}
        onSubmit={handleSubmit}
      >
        {({ validateForm, setTouched, values }) => (
          <Form className="w-full items-center">
            {currentStep === 0 && <OnBoardingForm1 />}
            {currentStep === 1 && <OnboardingForm2 />}
            {currentStep === 2 && <OnBoardingSuccess />}

            {currentStep <= 1 && (
              <div className="flex justify-end px-[4%] mt-4 w-full items-center ">
                <PrimaryButton
                  type="button"
                  variant="green"
                  onClick={() =>
                    handleNextClick(validateForm, setTouched, values)
                  }
                  className="btn btn-primary z-30"
                >
                  {currentStep < 1 ? "Click to Proceed" : "Proceed"}
                </PrimaryButton>
              </div>
            )}
          </Form>
        )}
      </Formik>
      {currentStep === 0 && isOpen && (
        <Modal>
          <ModalCard onContinue={handleModalConfirm} onCancel={closeModal} />
        </Modal>
      )}
    </OnBoardingLayout>
  );
}
