import Page, { metadata as baseMetadata } from '../../trip-plans/page';
import { guMetadata } from '../../../lib/gu';
import { pageDescriptionsGu } from '../../../data/seo-descriptions-gu';

export const metadata = guMetadata(baseMetadata, pageDescriptionsGu['trip-plans']);
export default Page;
