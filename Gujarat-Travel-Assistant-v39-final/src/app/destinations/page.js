import { pageMetadata } from '../../lib/seo';
import { pageDescriptions } from '../../data/seo-descriptions';
import { DestinationsPage } from '../../components/plans';

export const metadata = pageMetadata({ title: 'Destinations – સ્થળો', description: pageDescriptions['destinations'], path: '/destinations' });

export default function Page() {
  return <DestinationsPage />;
}
