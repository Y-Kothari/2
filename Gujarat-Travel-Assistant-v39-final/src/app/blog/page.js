import { pageMetadata } from '../../lib/seo';
import { pageDescriptions } from '../../data/seo-descriptions';
import { BlogPage } from '../../components/simple';

export const metadata = pageMetadata({ title: 'Blog – બ્લોગ', description: pageDescriptions['blog'], path: '/blog' });

export default function Page() {
  return <BlogPage />;
}
