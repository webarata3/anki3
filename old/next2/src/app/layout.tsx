import type { Metadata } from 'next';
import { Kosugi_Maru } from 'next/font/google';
import Head from 'next/head';
import './globals.css';

const kosugiMaru = Kosugi_Maru({
  variable: '--font-kosugi-maru',
  subsets: ['cyrillic', 'latin'],
  weight: '400',
});

export const metadata: Metadata = {
  title: '暗記さん',
  description: '暗記さんは、単語を暗記するためのアプリです。',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </Head>
      <body className={`${kosugiMaru.className} antialiased`}>{children}</body>
    </html>
  );
}
