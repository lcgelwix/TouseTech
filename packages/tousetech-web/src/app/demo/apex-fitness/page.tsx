import type { Metadata } from 'next';
import { Anton, Barlow } from 'next/font/google';
import Apex from './Apex';

const display = Anton({
  subsets: ['latin'],
  weight: '400',
  variable: '--display',
});
const body = Barlow({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--body',
});

export const metadata: Metadata = {
  title: 'Apex Fitness | Sample site by TouseTech',
};

export default function Page() {
  return (
    <div className={`${display.variable} ${body.variable}`}>
      <Apex />
    </div>
  );
}
