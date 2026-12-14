import DictionaryBrowser from '../../../components/vocabulary/DictionaryBrowser';
import { publicMetadata } from '../../../lib/seo';

export const metadata = publicMetadata('/vocabulary');

export default function VocabularyPage() {
  return <DictionaryBrowser />;
}
