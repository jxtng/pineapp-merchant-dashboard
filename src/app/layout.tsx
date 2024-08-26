import type { Metadata } from 'next';

import './globals.css';
import dynamic from 'next/dynamic';

export const metadata: Metadata = {
  title: 'pineapp',
  description: 'Customer sales support',
};
const Providers = dynamic(
  () => import('./providers').then((ctx) => ctx.default),
  {
    ssr: false,
  }
);
// Create a client
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
