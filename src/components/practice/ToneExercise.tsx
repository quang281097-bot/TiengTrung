import { toneDirections, type ToneTarget } from '../../lib/pronunciation';

export function ToneExercise({
  targets,
  selected,
  onSelect,
  disabled,
}: {
  targets: ToneTarget[];
  selected: number | null;
  onSelect: (index: number | null) => void;
  disabled?: boolean;
}) {
  if (!targets.length) return null;

  return (
    <label className="lx-tone-select">
      <span>Nội dung thu âm</span>
      <select disabled={disabled} value={selected ?? ''} onChange={(event) => onSelect(event.target.value === '' ? null : Number(event.target.value))}>
        <option value="">Đọc cả mẫu</option>
        {targets.map((target, index) => (
          <option key={index} value={index}>{target.hanzi} · {target.pinyin} · Kiểm tra thanh {target.tone}</option>
        ))}
      </select>
    </label>
  );
}

export function toneExerciseHint(target: ToneTarget) {
  return `Đọc riêng “${target.hanzi}” (${target.pinyin}), thanh ${target.tone} ${toneDirections[target.tone]}. Máy phân tích cao độ ngay trên thiết bị.`;
}
