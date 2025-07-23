import type { Metadata } from "next";
import { Manrope, Poppins } from "next/font/google";

import "./globals.css";
import dynamic from "next/dynamic";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--variable_1b340f",
  display: "swap",
});

const poppins = Poppins({
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
  variable: "--variable_e16692",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Pine Business Grow Dashboard",
  description:
    "The Pine Business Grow application is a multi Ui interphasing B2B and B2C Consumer Business Growth enterprise SAAS application. It is focused on solving very real, very relatable consumer business gaps in service delivery, HR, logistics, e-commerce, account management, Staff management, Tax management and remittance.",
  openGraph: {
    title: "Pine Business Grow Dashboard",
    description:
      "The Pine Business Grow application is a multi Ui interphasing B2B and B2C Consumer Business Growth enterprise SAAS application. It is focused on solving very real, very relatable consumer business gaps in service delivery, HR, logistics, e-commerce, account management, Staff management, Tax management and remittance.",
    url: "https://pinebusinessgrow.com",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pine Business Grow Dashboard",
    description:
      "The Pine Business Grow application is a multi Ui interphasing B2B and B2C Consumer Business Growth enterprise SAAS application. It is focused on solving very real, very relatable consumer business gaps in service delivery, HR, logistics, e-commerce, account management, Staff management, Tax management and remittance.",
  },
};

const Providers = dynamic(
  () => import("./providers").then((ctx) => ctx.default)
  // { ssr: false }
);

const TokenCheck = dynamic(
  () => import("../components/auth/TokenCheck").then((mod) => mod.default)
  // { ssr: false }
);

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      id="__next"
      className={`${manrope.variable} ${poppins.variable} bg-red-500`}
    >
      <body>
        <Providers>
          <TokenCheck />
          {children}
        </Providers>
      </body>
    </html>
  );
}
