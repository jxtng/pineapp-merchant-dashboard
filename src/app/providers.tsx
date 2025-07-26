"use client";
import { QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import type * as React from "react";
import { Provider as JotaiProvider } from "jotai";
import { getQueryClient } from "../api/getQueryClient";
import { Toaster as ReactHotToast } from "react-hot-toast";
import ThemeProvider from "../components/providers/themeProvider";
import { PaymentProvider } from "../components/providers/paymentProvider";
import { Toaster } from "sonner";

export default function Providers({ children }: { children: React.ReactNode }) {
  const queryClient = getQueryClient();
  return (
    <>
      <QueryClientProvider client={queryClient}>
        <JotaiProvider>
          <ThemeProvider>
            <PaymentProvider>{children}</PaymentProvider>
          </ThemeProvider>
        </JotaiProvider>
        <ReactQueryDevtools />
      </QueryClientProvider>
      <ReactHotToast />
      <Toaster position="top-center" richColors />
    </>
  );
}
