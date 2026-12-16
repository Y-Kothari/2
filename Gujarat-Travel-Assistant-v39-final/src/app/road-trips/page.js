import { pageMetadata } from '../../lib/seo';
import { pageDescriptions } from '../../data/seo-descriptions';
import { RoadTripsPage } from '../../components/extra';

export const metadata = pageMetadata({ title: 'Road Trips', description: pageDescriptions['road-trips'], path: '/road-trips' });

export default function Page() {
  return <RoadTripsPage />;
}
