import { pageUrls } from '../lib/seo';

export const metadata = {
  ...(pageUrls('/').alternates ? { alternates: pageUrls('/').alternates } : {}),
  title: 'Gujarat Travel Assistant – Explore Gujarat',
  description: 'Explore Gujarat destinations, build trip plans, estimate budgets and find practical travel guidance in English and Gujarati.',
  openGraph: {
    title: 'Gujarat Travel Assistant – Explore Gujarat',
    description: 'Explore Gujarat destinations, build trip plans, estimate budgets and find practical travel guidance in English and Gujarati.',
    siteName: 'Gujarat Travel Assistant',
    ...(pageUrls('/').url ? { url: '/' } : {}),
    locale: 'en_IN',
    type: 'website',
    images: [{ url: '/images/hero.webp', width: 1600, height: 900, alt: 'Explore Gujarat with Gujarat Travel Assistant' }],
  },
  twitter: { card: 'summary_large_image', title: 'Gujarat Travel Assistant – Explore Gujarat', description: 'Explore Gujarat destinations, build trip plans, estimate budgets and find practical travel guidance in English and Gujarati.', images: ['/images/hero.webp'] },
};
import HomePage from '../components/home';

export default function Page() {
  return <HomePage />;
}
