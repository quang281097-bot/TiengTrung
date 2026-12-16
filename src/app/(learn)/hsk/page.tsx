import '../../../styles/hskExam.css';

import HskExamCenter from '../../../components/practice/HskExamCenter';
import { publicMetadata } from '../../../lib/seo';

export const metadata = publicMetadata('/hsk');

export default function HskPage() {
  return <HskExamCenter />;
}
