import Page, { metadata as baseMetadata } from '../../budget-calculator/page';
import { guMetadata } from '../../../lib/gu';
import { pageDescriptionsGu } from '../../../data/seo-descriptions-gu';

export const metadata = guMetadata(baseMetadata, pageDescriptionsGu['budget-calculator']);
export default Page;
