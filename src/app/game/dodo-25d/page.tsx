import { StandaloneWebSession } from '../../../components/dashboard/useWebSession';
import { MusicProvider } from '../MusicControl';
import Simulator25D from './Simulator25D';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Thành phố DoDo 2.5D · Chibi Simulator',
  description: 'Bản thử nghiệm thế giới 2.5D Chibi Simulator của Thành phố DoDo — điều khiển Tiểu Tuyết 3D dạo sân tiệm trà, pha trà và luyện tiếng Trung.',
};

export default function DoDo25DPage() {
  return (
    <>
      <StandaloneWebSession />
      <MusicProvider>
        <Simulator25D />
      </MusicProvider>
    </>
  );
}
