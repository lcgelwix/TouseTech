import type { Metadata } from 'next';
import IndustryPage from '../../../components/IndustryPage';
import { dental } from '../../../lib/industries';

export const metadata: Metadata = {
  title: 'Ads for ' + dental.name,
  description: dental.metaDescription,
};

export default function DentalPage() {
  return <IndustryPage industry={dental} />;
}
