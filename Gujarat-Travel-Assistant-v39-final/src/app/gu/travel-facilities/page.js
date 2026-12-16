import Page, { metadata as baseMetadata } from '../../travel-facilities/page';
import { guMetadata } from '../../../lib/gu';
import { pageDescriptionsGu } from '../../../data/seo-descriptions-gu';

export const metadata = guMetadata(baseMetadata, pageDescriptionsGu['travel-facilities']);
export default Page;
