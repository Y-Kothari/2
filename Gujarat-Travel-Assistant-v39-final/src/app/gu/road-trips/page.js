import Page, { metadata as baseMetadata } from '../../road-trips/page';
import { guMetadata } from '../../../lib/gu';
import { pageDescriptionsGu } from '../../../data/seo-descriptions-gu';

export const metadata = guMetadata(baseMetadata, pageDescriptionsGu['road-trips']);
export default Page;
