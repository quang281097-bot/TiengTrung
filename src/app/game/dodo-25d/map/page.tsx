import { StandaloneWebSession } from '../../../../components/dashboard/useWebSession';
import { MusicProvider } from '../../MusicControl';
import PixelMapDemo from './PixelMapDemo';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Thử di chuyển trên Map Thành phố DoDo',
  description: 'Điều khiển Tiểu Tuyết di chuyển thử trên bản đồ thành phố pixel art mới.',
};

export default function PixelMapTestPage() {
  return (
    <>
      <StandaloneWebSession />
      <MusicProvider>
        <PixelMapDemo />
      </MusicProvider>
    </>
  );
}
