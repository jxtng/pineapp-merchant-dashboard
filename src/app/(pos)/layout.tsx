"use client";
import DashBoardLayout from "@/src/components/layouts/DashBoardLayout";
import React from "react";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <DashBoardLayout>{children}</DashBoardLayout>
      </body>
    </html>
  );
}
