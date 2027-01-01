import HskCourseHubPage from '../../../components/seo/HskCourseHubPage';
import { getSeoCourseHubData } from '../../../data/seoCourseCatalog';
import { publicMetadata } from '../../../lib/seo';

export const metadata = publicMetadata('/giao-trinh-hsk-3');

export default async function GiaoTrinhHsk3Page() {
  const data = await getSeoCourseHubData(3);
  return <HskCourseHubPage data={data} />;
}
