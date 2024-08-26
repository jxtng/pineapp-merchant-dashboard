'use client';
import { authAtom } from '@/src/store/authAtoms';
import { notify } from '@/src/utils/function';
import { useAtomValue } from 'jotai';
import { useRouter } from 'next/navigation';
import { ReactNode } from 'react';

export default function AdminLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  const router = useRouter();
  const auth: any = useAtomValue(authAtom);
  if (
    !auth ||
    !auth?.isAuthenticated ||
    auth?.type?.toLowerCase() !== 'admin'
  ) {
    router.push('/sign-in');
    notify('you have to be an admin to access this page', {
      type: 'error',
    });
    return null; // Return null if not authenticated
  }
  return (
    <article>
      {children}
    </article>
  );
}
