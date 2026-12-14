import type { hsk4Sheets } from '../../data/hsk4Sheets';
import IllustrationPanel from './IllustrationPanel';

const scenes = ['campus', 'payment', 'helping', 'health', 'work', 'love', 'climate',
  'family', 'festivals', 'career', 'plans', 'technology', 'arts', 'travel'] as const satisfies readonly (keyof typeof hsk4Sheets)[];

// Một số cảnh được vẽ lại để khớp người nói. Khóa gồm số bài và số bài khóa.
const friendScenes: Record<string, number> = { '5-1': 1, '5-3': 2, '7-1': 3, '11-2': 4, '12-1': 5, '18-3': 6 };

export default function Hsk4Scene({ lesson, section, title, className }: {
  lesson: number; section: number; title: string; className: string;
}) {
  const cell = (lesson - 1) * 4 + section;
  const custom = friendScenes[`${lesson}-${section + 1}`];
  const tile = custom
    ? ['friends', custom] as const
    : [scenes[Math.floor(cell / 6)], cell % 6 + 1] as const;
  return <IllustrationPanel level={4} tile={tile} alt={title} className={className} />;
}
