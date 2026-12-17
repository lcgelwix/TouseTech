import type { Ad } from '../lib/ads';
import AdPost from './AdPost';
import Phone from './Phone';

/** A single concept ad shown in a phone, for galleries. */
export default function AdMockup({ ad }: { ad: Ad }) {
  return (
    <Phone>
      <AdPost ad={ad} />
    </Phone>
  );
}
