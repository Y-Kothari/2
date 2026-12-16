import { pageMetadata } from '../../lib/seo';
import { pageDescriptions } from '../../data/seo-descriptions';
import { DistrictsPage } from '../../components/districts';

export const metadata = pageMetadata({ title: 'Explore by district', description: pageDescriptions['districts'], path: '/districts' });

export default function Page() {
  return <DistrictsPage />;
}
