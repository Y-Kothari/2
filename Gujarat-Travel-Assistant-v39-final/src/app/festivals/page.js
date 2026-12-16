import { pageMetadata } from '../../lib/seo';
import { pageDescriptions } from '../../data/seo-descriptions';
import { FestivalsPage } from '../../components/extra';

export const metadata = pageMetadata({ title: 'Festivals and Fairs', description: pageDescriptions['festivals'], path: '/festivals' });

export default function Page() {
  return <FestivalsPage />;
}
