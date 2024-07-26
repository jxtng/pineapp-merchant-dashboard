// OnboardingPage.tsx
"use client";
import { PrimaryButton } from "@/src/components/button/button";
import { OnBoardingLayout } from "@/src/components/layouts/onBoardingLayout";
import Modal, { useModal } from "@/src/components/modals/modal";
import { ModalCard } from "@/src/components/modals/modalCard";
import { StepIndicator } from "@/src/components/step/indicator";
import {
  OnBoardingForm1,
  OnboardingForm2,
  OnBoardingSuccess,
} from "@/src/screens/onBoarding/onBoarding1";
import { formDataAtom, OnboardingFormData } from "@/src/utils/formData";
import { formValidationSchema } from "@/src/utils/validations";
import { Form, Formik } from "formik";
import { useAtom } from "jotai";
import { useState } from "react";

export default function OnboardingPage() {
  const [formData, setFormData] = useAtom(formDataAtom);
  const [currentStep, setCurrentStep] = useState(0);
  const { isOpen, openModal, closeModal } = useModal();

  const handleSubmit = (values: OnboardingFormData) => {
    console.log(values);
    setFormData(values);
  };

  const nextStep = () => setCurrentStep((prev) => prev + 1);

  const handleNextClick = () => {
    if (currentStep === 0) {
      openModal();
    } else {
      nextStep();
    }
  };

  const handleModalConfirm = () => {
    closeModal();
    nextStep();
  };

  return (
    <OnBoardingLayout>
      <Formik
        initialValues={formData}
        validationSchema={formValidationSchema}
        onSubmit={handleSubmit}
      >
        {({ values, handleChange, handleBlur, errors, touched }) => (
          <Form className="w-full items-center">
            <StepIndicator currentStep={currentStep} totalSteps={3} />
            {currentStep === 0 && <OnBoardingForm1 />}
            {currentStep === 1 && <OnboardingForm2 />}
            {currentStep === 2 && <OnBoardingSuccess />}

            {currentStep <= 1 && (
              <div className="flex justify-end mt-4 w-full items-center ">
                <PrimaryButton
                  type="button"
                  variant="green"
                  onClick={handleNextClick}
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
