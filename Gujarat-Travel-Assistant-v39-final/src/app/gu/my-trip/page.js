import Page, { metadata as baseMetadata } from '../../my-trip/page';
import { guMetadata } from '../../../lib/gu';
import { pageDescriptionsGu } from '../../../data/seo-descriptions-gu';

export const metadata = guMetadata(baseMetadata, pageDescriptionsGu['my-trip']);
export default Page;
