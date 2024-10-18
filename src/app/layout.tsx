import type { Metadata } from 'next';
import { Manrope, Poppins } from 'next/font/google';

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  display: 'swap',
});
declare global {
  interface Window {
    MonnifySDK: {
      initialize: (config: any) => void;
    };
  }
}

const poppins = Poppins({
  weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900'],
  subsets: ['latin'],
  variable: '--font-poppins',
  display: 'swap',
});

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
    <html lang="en" className={`${manrope.variable} ${poppins.variable}`}>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
