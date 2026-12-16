import { pageMetadata } from '../../lib/seo';
import { pageDescriptions } from '../../data/seo-descriptions';
import { AboutPage } from '../../components/extra-pages';

export const metadata = pageMetadata({ title: 'About – અમારા વિશે', description: pageDescriptions['about'], path: '/about' });

export default function Page() {
  return <AboutPage />;
}
