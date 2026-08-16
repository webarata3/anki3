import '@/app/globals.css';
import clsx from 'clsx';
import type { Metadata, Viewport } from 'next';
import { Kosugi_Maru } from 'next/font/google';

const kosugiMaru = Kosugi_Maru({
  subsets: ['cyrillic', 'latin'],
  weight: '400',
});

export const metadata: Metadata = {
  title: '暗記さん',
  description: '英語と日本語の暗記用アプリ',
  // iOS（Safari）向けのホーム画面追加設定
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: '暗記さん',
  },
};

export const viewport: Viewport = {
  themeColor: '#000000',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <head>
        <link rel="icon" type="image/png" href="/favicon-96x96.png" sizes="96x96" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="shortcut icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/site.webmanifest" />
      </head>
      <body className={clsx(kosugiMaru.className, 'antialiased bg-white min-h-screen')}>
        {children}
      </body>
    </html>
  );
}
