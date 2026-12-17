import { getSessionUser } from '../../../lib/auth';
import { publicMetadata } from '../../../lib/seo';
import { MusicProvider } from '../MusicControl';
import DoDoGame from './DoDoGame';

export const dynamic = 'force-dynamic';
export const metadata = publicMetadata('/game/thanh-pho-dodo');

export default async function CityPage() {
  const user = await getSessionUser();
  const player = user?.id || 'guest';
  return <MusicProvider><DoDoGame key={player} player={player} /></MusicProvider>;
}
