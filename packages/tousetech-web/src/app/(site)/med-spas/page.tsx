import type { Metadata } from 'next';
import IndustryPage from '../../../components/IndustryPage';
import { medSpas } from '../../../lib/industries';

export const metadata: Metadata = {
  title: 'Ads for ' + medSpas.name,
  description: medSpas.metaDescription,
};

export default function MedSpasPage() {
  return <IndustryPage industry={medSpas} />;
}
