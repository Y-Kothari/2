import { pageMetadata } from '../../lib/seo';
import { pageDescriptions } from '../../data/seo-descriptions';
import MyTripPage from '../../components/mytrip';

export const metadata = pageMetadata({ title: 'My Trip – મારી ટ્રિપ', description: pageDescriptions['my-trip'], path: '/my-trip' });

export default function Page() {
  return <MyTripPage />;
}
