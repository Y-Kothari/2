import { pageMetadata } from '../../lib/seo';
import { pageDescriptions } from '../../data/seo-descriptions';
import { AssistantPage } from '../../components/simple';

export const metadata = pageMetadata({ title: 'AI Assistant', description: pageDescriptions['ai-assistant'], path: '/ai-assistant', noindex: true });

export default function Page() {
  return <AssistantPage />;
}
