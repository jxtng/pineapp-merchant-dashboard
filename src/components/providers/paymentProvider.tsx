"use client";

import { useSearchParams } from "next/navigation";

export const PaymentProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  // A provider incase there is a need to perform an action after payment gateway redirection
  // const searchParams = useSearchParams();

  // const isUrlFromPaymentGateway =
  //   searchParams.get("tx_ref") && searchParams.get("status");

  // console.log("Am coming from", document.referrer);
  // console.log("Am i a gayewat", isUrlFromPaymentGateway);
  return <>{children}</>;
};
