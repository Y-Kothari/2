import Page, { metadata as baseMetadata } from '../../food-finder/page';
import { guMetadata } from '../../../lib/gu';
import { pageDescriptionsGu } from '../../../data/seo-descriptions-gu';

export const metadata = guMetadata(baseMetadata, pageDescriptionsGu['food-finder']);
export default Page;
