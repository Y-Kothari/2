import { pageMetadata } from '../../lib/seo';
import { pageDescriptions } from '../../data/seo-descriptions';
import { SafetyPage } from '../../components/tools';

export const metadata = pageMetadata({ title: 'Travel Safety – ટ્રાવેલ સેફ્ટી', description: pageDescriptions['travel-safety'], path: '/travel-safety' });

export default function Page() {
  return <SafetyPage />;
}
