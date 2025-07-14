"use client";
import { OnBoardingResponse } from "@/src/api/types";
import logo from "@/src/assets/logo.svg";
import { PrimaryButton } from "@/src/components/button/button";
import { OnBoardingLayout } from "@/src/components/layouts/onBoardingLayout";
import { OnBoardingForm1 } from "@/src/components/onboarding/onBoarding1";
import { OnboardingForm2 } from "@/src/components/onboarding/onBoarding2";
import { OnBoardingSuccess } from "@/src/components/onboarding/onBoarding3";
import Spinner from "@/src/components/spinner";
import useAuth from "@/src/hooks/auth/useAuth";
import { useDataQueries } from "@/src/hooks/useDataQueries";
import { businessNameAtom } from "@/src/store/uiAtoms";
import { Form, Formik } from "formik";
import { useAtomValue, useSetAtom } from "jotai";
import { useState, useEffect, Suspense } from "react";
import { authAtom } from "@/src/store/authAtoms";
import { useRouter } from "next/navigation";
import { getInitialValues, withZodSchema } from "@/src/utils/zod";
import {
  NewMerchant,
  newMerchantSchema,
  newMerchantSchemaOne,
  newMerchantSchemaTwo,
} from "@/src/schemas/merchant.schema";
import { z } from "zod/v4";

export default function OnboardingPageWrapper() {
  return (
    <Suspense fallback={<Spinner />}>
      <OnboardingPage />
    </Suspense>
  );
}

function OnboardingPage() {
  const setBusinessName = useSetAtom(businessNameAtom);
  const setAuth = useSetAtom(authAtom);
  const auth = useAtomValue(authAtom);
  const router = useRouter();
  const { bankList, merchantCategoryList } = useDataQueries();
  const [currentStep, setCurrentStep] = useState(0);
  const { onBoardingMutation } = useAuth();
  const [responseData, setResponseData] = useState<OnBoardingResponse | null>(
    null
  );
  const [isSubmitting, setIsSubmitting] = useState(false);

  const bankOptions =
    bankList?.banks?.map((bank: any) => ({
      label: bank.name,
      value: bank.code,
    })) || [];

  const merchantCategoryOptions =
    merchantCategoryList?.categories?.map((category: any) => ({
      label: category.name,
      value: category._id,
    })) || [];

  // Redirect if onboarding is already completed
  useEffect(() => {
    if (auth?.isOnboardingCompleted && currentStep !== 2) {
      router.push("/");
    }
  }, [auth?.isOnboardingCompleted, router, currentStep]);

  // If we're checking onboarding status, show nothing - but allow step 3
  // if (auth?.isOnboardingCompleted && currentStep !== 2) {
  //   return null;
  // }

  const handleSubmit = async (values: NewMerchant) => {
    setIsSubmitting(true);
    // parse values to match schema
    const payload = newMerchantSchema.parse(values);

    try {
      const response = await onBoardingMutation.mutateAsync(payload);
      setResponseData(response);

      // Wait a moment for localStorage and auth state to sync
      await new Promise((resolve) => setTimeout(resolve, 100));

      // Update auth state to mark onboarding as completed
      const currentAuth = JSON.parse(localStorage.getItem("auth") || "null");
      setAuth({
        ...currentAuth,
        isOnboardingCompleted: true,
        merchant: response.data.merchant._id,
      });

      setCurrentStep(currentStep + 1);
    } catch (error) {
      console.error("Submission error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const getValidationFunction = () => {
    return withZodSchema(
      currentStep === 0
        ? newMerchantSchemaOne
        : currentStep === 1
        ? newMerchantSchemaTwo
        : z.object({})
    );
  };

  const handleNextClick = async (
    validateForm: any,
    setTouched: any,
    values: NewMerchant
  ) => {
    const errors = await validateForm(values);

    if (Object.keys(errors).length === 0) {
      if (currentStep === 0) {
        setBusinessName(values.name.split(" ").join("_"));
        setCurrentStep(currentStep + 1);
      } else {
        if (currentStep === 1) await handleSubmit(values);
      }
    } else {
      setTouched(errors);
    }
  };

  return (
    <OnBoardingLayout logo={logo}>
      <Formik
        initialValues={getInitialValues(newMerchantSchema)}
        validate={getValidationFunction()}
        onSubmit={handleSubmit}
      >
        {({ validateForm, setTouched, values, errors }) => (
          <Form className="w-full items-center">
            {currentStep === 0 && (
              <OnBoardingForm1
                merchantCategoryOptions={merchantCategoryOptions}
              />
            )}
            {currentStep === 1 && <OnboardingForm2 bankOptions={bankOptions} />}
            {currentStep === 2 && <OnBoardingSuccess data={responseData} />}

            <div className="flex flex-col gap-4 px-4 w-full">
              {/* Add error message display */}
              {currentStep === 1 &&
                typeof errors.account_details === "string" && (
                  <div className="w-full bg-red-50 p-4 rounded-md border border-red-200">
                    <p className="text-red-600 font-semibold flex items-center gap-2">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                      >
                        <path
                          fillRule="evenodd"
                          d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                          clipRule="evenodd"
                        />
                      </svg>
                      {errors.account_details}
                    </p>
                  </div>
                )}

              {Object.keys(errors).length > 0 && (
                <p className="text-red-600">Some fields have errors... </p>
              )}
              {/* Action Buttons */}
              <div className="flex gap-2 justify-end *:grow">
                {currentStep === 1 && (
                  <PrimaryButton
                    type="button"
                    variant="transparent"
                    onClick={() => setCurrentStep((prev) => prev - 1)}
                    className="btn btn-primary z-30 lg:h-14 h-12"
                  >
                    Back
                  </PrimaryButton>
                )}
                {currentStep <= 1 && (
                  <PrimaryButton
                    type="button"
                    variant="green"
                    onClick={() =>
                      handleNextClick(validateForm, setTouched, values)
                    }
                    disabled={isSubmitting}
                    className="btn btn-primary z-30 lg:h-14 h-12"
                  >
                    {isSubmitting ? (
                      <Spinner size="size-5" />
                    ) : currentStep < 1 ? (
                      "Click to Proceed"
                    ) : (
                      "Proceed"
                    )}
                  </PrimaryButton>
                )}
              </div>
            </div>
          </Form>
        )}
      </Formik>
    </OnBoardingLayout>
  );
}
