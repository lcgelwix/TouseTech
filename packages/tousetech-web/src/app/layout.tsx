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
  title: 'TouseTech — Modern Websites. Real Results.',
  description:
    'We create modern, high-performing websites that help businesses grow online and stand out from competitors.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${archivo.variable}`}>
      <body>{children}</body>
    </html>
  );
}
