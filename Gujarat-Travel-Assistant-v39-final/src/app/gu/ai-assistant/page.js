import Page, { metadata as baseMetadata } from '../../ai-assistant/page';
import { guMetadata } from '../../../lib/gu';
import { pageDescriptionsGu } from '../../../data/seo-descriptions-gu';

export const metadata = guMetadata(baseMetadata, pageDescriptionsGu['ai-assistant']);
export default Page;
