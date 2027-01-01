import HskCourseHubPage from '../../../components/seo/HskCourseHubPage';
import { getSeoCourseHubData } from '../../../data/seoCourseCatalog';
import { publicMetadata } from '../../../lib/seo';

export const metadata = publicMetadata('/giao-trinh-hsk-1');

export default async function GiaoTrinhHsk1Page() {
  const data = await getSeoCourseHubData(1);
  return <HskCourseHubPage data={data} />;
}
