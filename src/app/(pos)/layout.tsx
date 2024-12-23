'use client';
import DashBoardLayout from '@/src/components/layouts/DashBoardLayout';
import React from 'react';

export default function PosLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <main>
      <DashBoardLayout>{children}</DashBoardLayout>
    </main>
  );
}
