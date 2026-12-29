import MapEditor from './MapEditor';

export const metadata = { title: 'Xưởng bản đồ DoDo' };

export default function MapEditorPage({ searchParams }: { searchParams: { layout?: string } }) {
  const roadsOnly = searchParams.layout === 'roads96';
  return <MapEditor key={roadsOnly ? 'roads96' : 'default'} roadsOnly={roadsOnly} pixelUrl="/game/map-editor/pixel" />;
}
