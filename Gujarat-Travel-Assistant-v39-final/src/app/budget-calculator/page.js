import { pageMetadata } from '../../lib/seo';
import { pageDescriptions } from '../../data/seo-descriptions';
import { BudgetPage } from '../../components/tools';

export const metadata = pageMetadata({ title: 'Budget Calculator – બજેટ કેલ્ક્યુલેટર', description: pageDescriptions['budget-calculator'], path: '/budget-calculator' });

export default function Page() {
  return <BudgetPage />;
}
