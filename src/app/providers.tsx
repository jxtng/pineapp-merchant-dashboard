"use client";
import { QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import type * as React from "react";
import { Provider as JotaiProvider } from "jotai";
import { getQueryClient } from "../api/getQueryClient";
import { Toaster } from "react-hot-toast";
import ThemeProvider from "../components/providers/themeProvider";
import { PaymentProvider } from "../components/providers/paymentProvider";
import { StyledEngineProvider } from "@mui/material";

export default function Providers({ children }: { children: React.ReactNode }) {
  const queryClient = getQueryClient();
  return (
    <>
      <QueryClientProvider client={queryClient}>
        <JotaiProvider>
          <ThemeProvider>
            <PaymentProvider>
              {/* Might not be necessary. Used to make tailwindcss overide mui styles */}
              <StyledEngineProvider injectFirst>
                {children}
              </StyledEngineProvider>
            </PaymentProvider>
          </ThemeProvider>
        </JotaiProvider>
        <ReactQueryDevtools initialIsOpen={false} />
      </QueryClientProvider>
      <Toaster />
    </>
  );
}
