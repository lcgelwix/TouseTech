import type { Metadata } from 'next';
import IndustryPage from '../../../components/IndustryPage';
import { homeServices } from '../../../lib/industries';

export const metadata: Metadata = {
  title: 'Ads for ' + homeServices.name,
  description: homeServices.metaDescription,
};

export default function HomeServicesPage() {
  return <IndustryPage industry={homeServices} />;
}
