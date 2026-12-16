import type { Metadata } from 'next';
import { Karla, Young_Serif } from 'next/font/google';
import Harbor from './Harbor';

const display = Young_Serif({
  subsets: ['latin'],
  weight: '400',
  variable: '--display',
});
const body = Karla({ subsets: ['latin'], variable: '--body' });

export const metadata: Metadata = {
  title: 'Harbor Grill | Sample site by TouseTech',
};

export default function Page() {
  return (
    <div className={`${display.variable} ${body.variable}`}>
      <Harbor />
    </div>
  );
}
