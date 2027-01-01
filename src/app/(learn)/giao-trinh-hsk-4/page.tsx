import HskCourseHubPage from '../../../components/seo/HskCourseHubPage';
import { getSeoCourseHubData } from '../../../data/seoCourseCatalog';
import { publicMetadata } from '../../../lib/seo';

export const metadata = publicMetadata('/giao-trinh-hsk-4');

export default async function GiaoTrinhHsk4Page() {
  const data = await getSeoCourseHubData(4);
  return <HskCourseHubPage data={data} />;
}
