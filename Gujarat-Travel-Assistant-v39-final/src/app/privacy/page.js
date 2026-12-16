import { pageMetadata } from '../../lib/seo';
import { PrivacyPage } from '../../components/extra-pages';

export const metadata = pageMetadata({
  title: 'Privacy Policy – ગોપનીયતા નીતિ',
  description: 'How Gujarat Travel Assistant handles your information: no accounts, trip plans saved only in your own browser.',
  path: '/privacy',
});

export default function Page() {
  return <PrivacyPage />;
}
