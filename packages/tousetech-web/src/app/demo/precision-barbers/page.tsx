import type { Metadata } from 'next';
import { Alfa_Slab_One, Work_Sans } from 'next/font/google';
import Barbers from './Barbers';

const display = Alfa_Slab_One({
  subsets: ['latin'],
  weight: '400',
  variable: '--display',
});
const body = Work_Sans({ subsets: ['latin'], variable: '--body' });

export const metadata: Metadata = {
  title: 'Precision Barbers | Sample site by TouseTech',
};

export default function Page() {
  return (
    <div className={`${display.variable} ${body.variable}`}>
      <Barbers />
    </div>
  );
}
