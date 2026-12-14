import { hsk2Sheets } from '../../data/hsk2Sheets';
import { hsk3Sheets } from '../../data/hsk3Sheets';
import { hsk4Sheets } from '../../data/hsk4Sheets';

type PanelProps = (
  | { level: 2; tile: readonly [keyof typeof hsk2Sheets, number] }
  | { level: 4; tile: readonly [keyof typeof hsk4Sheets, number] }
  | { level: 3; tile: readonly [keyof typeof hsk3Sheets, number] }
) & {
  alt?: string;
  rounded?: boolean;
  className?: string;
};

// Các đường chia trong tranh vẽ tay có thể lệch vài pixel giữa các hàng.
// Hàng lưu mép dưới và các mốc chia cột. Ô được đếm từ 1, trái sang phải.
function getFrame({ width, rows }: { width: number; rows: number[][] }, cell: number, square: boolean, inset: number) {
  const columns = rows[0].length;
  const row = Math.floor((cell - 1) / columns);
  const column = (cell - 1) % columns;
  const height = rows[rows.length - 1][0];
  const [bottom, ...dividers] = rows[row];
  const edges = [0, ...dividers, width];
  const top = row === 0 ? 0 : rows[row - 1][0];
  const w = edges[column + 1] - edges[column] - inset * 2;
  const h = bottom - top - inset * 2;
  const frameWidth = square ? Math.min(w, h) : w;
  const frameHeight = square ? frameWidth : h;
  const x = edges[column] + inset + (w - frameWidth) / 2;
  const y = top + inset + (h - frameHeight) / 2;
  return {
    aspect: frameWidth / frameHeight,
    style: {
      width: `${100 * width / frameWidth}%`,
      height: `${100 * height / frameHeight}%`,
      left: `${-100 * x / frameWidth}%`,
      top: `${-100 * y / frameHeight}%`,
    },
  };
}

export default function IllustrationPanel(props: PanelProps) {
  const { level, tile: [sheet, cell], rounded = false, alt = '', className = '' } = props;
  const layout = props.level === 2 ? hsk2Sheets[props.tile[0]] : props.level === 3 ? hsk3Sheets[props.tile[0]] : hsk4Sheets[props.tile[0]];
  const frame = getFrame(layout, cell, rounded, sheet === 'cast' ? 3 : 6);
  const src = sheet === 'cast' ? '/lessons/hsk1-art/cast.webp' : `/lessons/hsk${level}-art/${sheet}.webp`;
  return (
    <div
      className={`tb-crop${rounded ? ' is-rounded' : ''} ${className}`}
      style={{ aspectRatio: frame.aspect }}
    >
      <img src={src} alt={alt} loading="lazy" style={frame.style} />
    </div>
  );
}
