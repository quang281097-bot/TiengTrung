import { getSessionUser } from '../../../lib/auth';
import { publicMetadata } from '../../../lib/seo';
import Campaign from '../life/Campaign';

export const dynamic = 'force-dynamic';

export const metadata = publicMetadata('/game/cuoc-doi-tieng-trung');

export default async function GamePage() {
  const user = await getSessionUser();
  return (
    <Campaign
      key={user?.id || 'guest'}
      player={user?.id || 'guest'}
      isAdmin={user?.role === 'admin'}
    />
  );
}
