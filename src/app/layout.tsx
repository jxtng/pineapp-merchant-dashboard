import type { Metadata } from 'next';
import './globals.css';
import { Provider } from 'jotai';

export const metadata: Metadata = {
  title: 'pineapp',
  description: 'Customer sales support',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Provider>{children}</Provider>
      </body>
    </html>
  );
}
