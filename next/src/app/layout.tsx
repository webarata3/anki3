import clsx from 'clsx';
import type { Metadata } from 'next';
import { Kosugi_Maru } from 'next/font/google';
import './globals.css';

const kosugiMaru = Kosugi_Maru({
  variable: '--font-kosugi-maru',
  subsets: ['cyrillic', 'latin'],
  weight: '400',
});

export const metadata: Metadata = {
  title: '暗記さん',
  description: '英語と日本語の暗記用アプリ',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className={clsx(kosugiMaru.variable, 'antialiased bg-white min-h-screen')}>
        {children}
      </body>
    </html>
  );
}
