import { pageMetadata } from '../../lib/seo';
import { DisclaimerPage } from '../../components/extra-pages';

export const metadata = pageMetadata({
  title: 'Disclaimer – અસ્વીકરણ',
  description: 'Travel details such as timings, tickets and prices can change. Always confirm with the official source before you travel.',
  path: '/disclaimer',
});

export default function Page() {
  return <DisclaimerPage />;
}
