import type { Metadata } from 'next';
import { Archivo, Inter } from 'next/font/google';
import './global.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const archivo = Archivo({
  subsets: ['latin'],
  axes: ['wdth'],
  variable: '--font-display',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://tousetech.com'),
  title: {
    default:
      'TouseTech | AI-powered ads for local businesses in Wilmington, NC',
    template: '%s | TouseTech',
  },
  description:
    'TouseTech makes and runs Facebook and Instagram ads for med spas, home services and dental clinics in Wilmington, NC.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${archivo.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
