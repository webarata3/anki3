import { Kosugi_Maru, PT_Serif } from 'next/font/google';

export const kosugiMaru = Kosugi_Maru({
  variable: '--font-kosugi-maru',
  subsets: ['cyrillic', 'latin'],
  weight: '400',
});

export const ptSerif = PT_Serif({
  variable: '--font-pt-serif',
  subsets: ['latin'],
  weight: '400',
});
