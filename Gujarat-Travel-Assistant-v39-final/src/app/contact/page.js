import { pageMetadata } from '../../lib/seo';
import { pageDescriptions } from '../../data/seo-descriptions';
import { ContactPage } from '../../components/simple';

export const metadata = pageMetadata({ title: 'Contact – સંપર્ક', description: pageDescriptions['contact'], path: '/contact' });

export default function Page() {
  return <ContactPage />;
}
