import type { Metadata } from "next";
import { Manrope, Poppins } from "next/font/google";

import "./globals.css";
import dynamic from "next/dynamic";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

declare global {
  interface Window {
    MonnifySDK: {
      initialize: (config: any) => void;
    };
  }
}

const poppins = Poppins({
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "PineApp Sales Tax Dashboard",
  description:
    "A comprehensive sales tax management dashboard built for merchants, admins, and super admins to handle tax-related operations and business management.",
};

const Providers = dynamic(
  () => import("./providers").then((ctx) => ctx.default),
  {
    ssr: false,
  }
);

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${manrope.variable} ${poppins.variable}`}>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
