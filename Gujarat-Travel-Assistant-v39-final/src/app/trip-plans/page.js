import { pageMetadata } from '../../lib/seo';
import { pageDescriptions } from '../../data/seo-descriptions';
import { PlansPage } from '../../components/plans';

export const metadata = pageMetadata({ title: 'Trip Plans – ટ્રિપ પ્લાન', description: pageDescriptions['trip-plans'], path: '/trip-plans' });

export default function Page() {
  return <PlansPage />;
}
