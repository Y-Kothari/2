import { pageMetadata } from '../../lib/seo';
import { pageDescriptions } from '../../data/seo-descriptions';
import { FacilitiesPage } from '../../components/tools';

export const metadata = pageMetadata({ title: 'Travel Facilities – ટ્રાવેલ સુવિધાઓ', description: pageDescriptions['travel-facilities'], path: '/travel-facilities' });

export default function Page() {
  return <FacilitiesPage />;
}
