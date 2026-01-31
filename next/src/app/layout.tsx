import '@/app/globals.css';
import clsx from 'clsx';
import type { Metadata } from 'next';
import { Kosugi_Maru } from 'next/font/google';

const kosugiMaru = Kosugi_Maru({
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
      <head>
        <link rel="manifest" href="/manifest.webmanifest" />
      </head>
      <body className={clsx(kosugiMaru.className, 'antialiased bg-white min-h-screen')}>
        {children}
      </body>
    </html>
  );
}
