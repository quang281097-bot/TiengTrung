import { getSessionUser } from '../../../lib/auth';
import { StandaloneWebSession } from '../../../components/dashboard/useWebSession';
import { publicMetadata, SITE_NAME, SITE_URL } from '../../../lib/seo';
import { MusicProvider } from '../MusicControl';
import DoDoGame from './DoDoGame';
import { CityMapProvider } from './CityMapProvider';
import { adminCityFor } from './adminCity';

export const dynamic = 'force-dynamic';
export const metadata = publicMetadata('/game/thanh-pho-dodo');

const gameJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'VideoGame',
  name: `Thành phố DoDo — ${SITE_NAME}`,
  url: `${SITE_URL}/game/thanh-pho-dodo`,
  inLanguage: ['vi', 'zh-CN'],
  genre: ['Educational', 'Role-playing'],
  gamePlatform: 'Web Browser',
  applicationCategory: 'Game',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'VND' },
};

export default async function CityPage() {
  const user = await getSessionUser();
  const player = user?.id || 'guest';
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(gameJsonLd) }} />
      <StandaloneWebSession />
      <MusicProvider>
        <CityMapProvider>
          <DoDoGame key={player} player={player} adminGame={adminCityFor(user?.role)} />
        </CityMapProvider>
      </MusicProvider>
    </>
  );
}
