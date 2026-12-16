import { pageMetadata } from '../../lib/seo';
import { pageDescriptions } from '../../data/seo-descriptions';
import { FoodPage } from '../../components/tools';

export const metadata = pageMetadata({ title: 'Food Finder – ફૂડ ફાઇન્ડર', description: pageDescriptions['food-finder'], path: '/food-finder' });

export default function Page() {
  return <FoodPage />;
}
