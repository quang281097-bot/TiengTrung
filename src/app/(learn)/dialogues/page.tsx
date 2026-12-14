import FeaturePageLayout from '../../../components/dashboard/FeaturePageLayout';
import { dialoguesPageData } from '../../../data/featureMenuData';
import { publicMetadata } from '../../../lib/seo';

export const metadata = publicMetadata('/dialogues');

export default function DialoguesPage() {
  return <FeaturePageLayout data={dialoguesPageData} />;
}
