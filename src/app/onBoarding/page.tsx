'use client';
import logo from '@/src/assets/logo.png';
import { PrimaryButton } from '@/src/components/button/button';
import { OnBoardingLayout } from '@/src/components/layouts/onBoardingLayout';
import Modal, { useModal } from '@/src/components/modals/modal';
import { ModalCard } from '@/src/components/modals/modalCard';
import { StepIndicator } from '@/src/components/step/indicator';
import {
  OnBoardingForm1,
  OnboardingForm2,
  OnBoardingSuccess,
} from '@/src/components/onBoarding/onBoarding1';
import { formDataAtom, OnboardingFormData } from '@/src/utils/formData';
import { formValidationSchema } from '@/src/utils/validations';
import { Form, Formik } from 'formik';
import { useAtom } from 'jotai';
import { useState } from 'react';
export default function OnboardingPage() {
  const [formData, setFormData] = useAtom(formDataAtom);
  const [currentStep, setCurrentStep] = useState(0);
  const { isOpen, openModal, closeModal } = useModal();

  const handleSubmit = (values: OnboardingFormData) => {
    console.log(values);
    setFormData(values);
    nextStep();
  };

  const nextStep = () => setCurrentStep((prev) => prev + 1);

  const handleNextClick = (
    validateForm: any,
    setTouched: any,
    values: OnboardingFormData
  ) => {
    validateForm(values).then((errors: any) => {
      if (Object.keys(errors).length === 0) {
        if (currentStep === 0) {
          openModal();
        } else {
          nextStep();
        }
      } else {
        setTouched(errors);
      }
    });
  };

  const handleModalConfirm = () => {
    closeModal();
    nextStep();
  };

  return (
    <OnBoardingLayout logo={logo}>
      <Formik
        initialValues={formData}
        validationSchema={formValidationSchema}
        onSubmit={handleSubmit}
      >
        {({ validateForm, setTouched, values }) => (
          <Form className="w-full items-center">
            {/* <StepIndicator currentStep={currentStep} totalSteps={3} /> */}
            {currentStep === 0 && <OnBoardingForm1 />}
            {currentStep === 1 && <OnboardingForm2 />}
            {currentStep === 2 && <OnBoardingSuccess />}

            {/* {currentStep <= 1 && (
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
            )} */}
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
