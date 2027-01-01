import HskCourseHubPage from '../../../components/seo/HskCourseHubPage';
import { getSeoCourseHubData } from '../../../data/seoCourseCatalog';
import { publicMetadata } from '../../../lib/seo';

export const metadata = publicMetadata('/giao-trinh-hsk-2');

export default async function GiaoTrinhHsk2Page() {
  const data = await getSeoCourseHubData(2);
  return <HskCourseHubPage data={data} />;
}
