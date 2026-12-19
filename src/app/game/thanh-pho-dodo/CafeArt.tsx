import { word } from '../life/model';
import { cafeMenu } from './cityGame';
import c from './Cafe.module.css';

export function CafeSprite({ index }: { index: number }) {
  return (
    <i
      aria-hidden
      className={c.sprite}
      data-row={Math.floor(index / 4)}
      style={{ backgroundPositionX: ((index % 4) * 100) / 3 + '%' }}
    />
  );
}

export function CafeItem({ name }: { name: string }) {
  const item = name.replace(/^[一两三四]份/, '');
  const index = cafeMenu.findIndex(([phrase]) => word(phrase).text === item);
  if (index === -1) return null;
  return (
    <span className={c.item}>
      <CafeSprite index={cafeMenu[index][2] + 8} />
    </span>
  );
}
