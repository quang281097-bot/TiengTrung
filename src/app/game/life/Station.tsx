import type { ComponentType } from 'react';
import { DentalItem } from './Bathroom';
import { recipe } from './kitchen';
import type { Game, Step } from './model';
import css from './Stations.module.css';

export function stationFor(s: Step) {
  if (
    s.room === 'bathroom' &&
    ((s.id === 'find' && s.answer === '牙刷') || s.id === 'find-paste' || s.id === 'brush')
  )
    return 'dental';
  if (s.room === 'kitchen') {
    if (s.art === 'breakfast' || s.id === 'dinner') return 'meal';
    if (s.answer.startsWith('洗')) return 'rinse';
    if (s.answer.startsWith('切')) return 'cut';
    if (s.art === 'cook') {
      if (s.type === 'object') return 'collect';
      if (/^打鸡蛋|^把三个|^搅拌|^包饺子|^拌馅/.test(s.answer)) return 'mix';
      if (s.answer === '装盘') return 'plate';
      return 'stove';
    }
  }
  if (s.room === 'cafe' && s.type !== 'talk' && !s.id.startsWith('exam-')) {
    if (s.answer === '擦桌子') return 'wipe';
    if (s.answer === '洗杯子') return 'cup';
  }
  if (s.id === 'chore' && ['扫地', '拖地', '收拾房间'].includes(s.answer)) return 'sweep';
}

function food(g: Game, task: string) {
  const ingredients = Object.keys(recipe(g)?.[2] || {});
  if (task === '洗碗') return '碗';
  if (task === '切肉') return ingredients.find((k) => k.endsWith('肉')) || '猪肉';
  if (/^(切|洗)(菜|丝)$/.test(task))
    return ingredients.find((k) => ['白菜', '青菜', '西红柿', '土豆', '青椒'].includes(k)) || '青菜';
  if (task === '搅拌' || task.includes('蛋液')) return '鸡蛋';
  return ingredients.find((k) => task.includes(k)) || '';
}

function Sink({ running }: { running: boolean }) {
  return (
    <svg className={css.sink} viewBox="0 0 130 100" fill="#dee5df" stroke="#774f39" strokeWidth="3">
      <path d="M5 61h120l-7 29q-1 5-8 5H18q-6 0-7-5Z" />
      <ellipse cx="65" cy="62" rx="61" ry="13" fill="#fff5df" />
      <ellipse cx="65" cy="62" rx="51" ry="8" fill="#73b8c4" />
      <path d="M101 54V25q0-22-20-22T61 30h9q0-18 11-18t10 13v29Z" fill="#e0c080" />
      {running && (
        <g className={css.flow} fill="none" strokeLinecap="round" strokeWidth="5">
          <path d="M65 33v28M60 35v23m10-23v26" stroke="#6cdcef" />
          <path d="M65 33v28m-18-6-10-6m41 8 7-9" stroke="white" strokeWidth="3" />
        </g>
      )}
    </svg>
  );
}

export function Station({
  g,
  kind,
  active,
  chosen,
  Product,
}: {
  g: Game;
  kind: NonNullable<ReturnType<typeof stationFor>>;
  active: boolean;
  chosen?: string;
  Product: ComponentType<{ name: string }>;
}) {
  const s = g.queue[0];
  const dental = kind === 'dental';
  const held = dental && (s.id !== 'find' || active);
  const paste = dental && ((s.id === 'find-paste' && active) || s.id === 'brush');
  const brush = dental && s.id === 'brush' && active;
  const apron = kind === 'wipe' || kind === 'cup';
  const ingredient = food(g, s.answer);
  return (
    <div className={css.action} data-action={kind} data-active={active}>
      {(kind === 'cup' || kind === 'rinse') && <Sink running={active} />}
      <div className={css.person}>
        <div className={css.approach} data-apron={apron} data-dental={dental} />
        <div className={css.perform}>
          {dental && (
            <div className={css.dentist} data-held={held} data-brushing={brush}>
              {held && !brush && (
                <>
                  <div className={css.inHand}>
                    <DentalItem />
                  </div>
                  {paste && (
                    <div className={css.inHandPaste}>
                      <DentalItem paste />
                    </div>
                  )}
                </>
              )}
            </div>
          )}
          {kind === 'meal' && (
            <div className={css.seated}>
              <div />
            </div>
          )}
          {kind === 'sweep' && (
            <div className={css.dressed}>
              <svg
                className={css.broom}
                viewBox="0 0 80 130"
                stroke="#6a4024"
                strokeWidth="3"
                strokeLinecap="round"
              >
                <path d="M9 6 51 95" strokeWidth="10" />
                <path d="M9 6 51 95" stroke="#dfa558" strokeWidth="5" />
                <path
                  d="M41 87 57 81 77 115Q52 129 28 123Z"
                  fill={s.answer === '拖地' ? '#a4d6d5' : '#ffce62'}
                />
                <path d="m39 96 23-5m-11 8 3 21m-8-19-4 20m14-23 9 19" />
                <path d="M5 15q7-6 14-4l4 9-13 6Z" fill="#f4c19c" />
              </svg>
            </div>
          )}
          {apron && <div className={css.apron} />}
          {['stove', 'cut', 'rinse', 'mix', 'plate', 'collect'].includes(kind) && (
            <div className={css.cook} />
          )}
        </div>
      </div>
      {kind === 'meal' && active && (
        <>
          <div className={css.table} />
          <div className={css.breakfast}>
            <Product name={chosen || g.recipe} />
          </div>
        </>
      )}
      {kind === 'wipe' && active && <div className={css.cloth} />}
      {kind === 'cut' && <div className={css.board} />}
      {active &&
        (['collect', 'plate'].includes(kind) ||
          (ingredient && ['rinse', 'cut', 'mix', 'stove'].includes(kind))) && (
          <div className={css.ingredient}>
            <Product name={kind === 'plate' ? g.recipe : kind === 'collect' ? s.answer : ingredient} />
          </div>
        )}
      {kind === 'cut' && active && (
        <svg
          className={css.knife}
          viewBox="0 0 100 48"
          stroke="#644023"
          strokeWidth="3"
          strokeLinejoin="round"
        >
          <rect x="1" y="4" width="49" height="12" rx="6" fill="#9c5032" />
          <path d="M41 3h55v38q-26 3-55 0Z" fill="#e1e6e6" />
          <path d="M45 35h47" stroke="#fff" strokeWidth="5" />
          <path d="M10 4h17l-3 11q-9 9-16-1Z" fill="#ffd0a6" />
        </svg>
      )}
      {kind === 'mix' && <div className={css.bowl} />}
      {kind === 'stove' && active && s.answer !== '关火' && <div className={css.heat}>♨</div>}
    </div>
  );
}
