import Page, { metadata as baseMetadata } from '../../travel-safety/page';
import { guMetadata } from '../../../lib/gu';
import { pageDescriptionsGu } from '../../../data/seo-descriptions-gu';

export const metadata = guMetadata(baseMetadata, pageDescriptionsGu['travel-safety']);
export default Page;
