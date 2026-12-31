import { useEffect, useRef, useState } from 'react';
import Icon from '../../../components/ui/Icon';
import type { Game } from '../life/model';
import { HeroSprite } from '../life/Sprites';
import { avatars, currentAvatar, shirts, type Avatar, type Style } from './avatar';
import { useReading } from './Reading';
import s from '../Games.module.css';

const labels: Record<Style, [string, string]> = {
  pixel: ['经典', 'Pixel'],
  0: ['花发夹', 'Kẹp hoa'],
  1: ['短发', 'Tóc ngắn'],
  2: ['双丸子', 'Hai búi'],
  3: ['紫发', 'Tóc tím'],
};
const colors: Record<Avatar['shirt'], [string, string, string]> = {
  0: ['白色', 'Trắng', '#fffaf0'],
  1: ['蓝色', 'Xanh dương', '#65b6ee'],
  2: ['粉色', 'Hồng', '#f599a9'],
  4: ['绿色', 'Xanh lá', '#249b7d'],
};

export function AvatarPicker({ game, draft, entering, cancel, tryOn, confirm }: {
  game: Game;
  draft?: Avatar;
  entering: boolean;
  cancel: () => void;
  tryOn: (avatar: Avatar) => void;
  confirm: (id: Avatar) => void;
}) {
  const { short, t } = useReading();
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, select] = useState<Style>(() => draft?.style ?? currentAvatar(game));
  const [shirt, setShirt] = useState(draft?.shirt ?? game.dodoAvatar?.shirt ?? 0);
  const wearing = game.dodoSeasons?.boutique?.wearing;
  const [view, turn] = useState(0);
  const [walking, walk] = useState(false);
  useEffect(() => { dialog.current?.showModal(); }, []);
  return (
    <dialog ref={dialog} className={s.settings + ' ' + s.picker} onClose={cancel} aria-labelledby="avatar-title">
      <header>
        <h2 id="avatar-title">{t('设计角色', 'Thiết kế nhân vật')}</h2>
        <button type="button" aria-label="Đóng chọn nhân vật" onClick={() => dialog.current?.close()}>
          <Icon name="x" size={19} />
        </button>
      </header>
      <div className={s.mirror}>
        <button type="button" aria-label="Xoay trái" onClick={() => turn((view + 3) % 4)}>
          <Icon name="chevron-left" />
        </button>
        <div className={s.model} role="img" aria-label={labels[selected][1] + ' · ' + ['Trước', 'Phải', 'Sau', 'Trái'][view]}>
          <HeroSprite key={selected} game={game} avatar={selected} shirt={shirt} row={[2, 1, 0, 1][view]}
            left={view === 3} walking={walking} greeting />
        </div>
        <button type="button" aria-label="Xoay phải" onClick={() => turn((view + 1) % 4)}>
          <Icon name="chevron-right" />
        </button>
        <button type="button" className={s.tryWalk} aria-label="Đi thử" aria-pressed={walking}
          onClick={() => walk(!walking)}>
          {walking ? short('站立','Đứng lại') : short('走一走','Đi thử')}
        </button>
      </div>
      <div className={s.styles} role="group" aria-label="Kiểu nhân vật">
        {avatars.map(id => (
          <button type="button" key={id} aria-pressed={selected === id} aria-label={labels[id][1]}
            onClick={() => select(id)}>
            <span><HeroSprite game={game} avatar={id} shirt={shirt} row={2} still /></span>
            {short(...labels[id])}
            {selected === id && <Icon name="check" size={15} />}
          </button>
        ))}
      </div>
      {selected !== 'pixel' && !wearing && <div className={s.shirts} role="group" aria-label="Màu áo">
        <b>{short('上衣', 'Màu áo')}</b>
        {shirts.map(id => {
          const [zh, vi, color] = colors[id];
          return <button key={id} type="button" title={short(zh, vi)} aria-label={vi}
            aria-pressed={shirt === id} onClick={() => setShirt(id)} style={{ backgroundColor: color }}>
            {shirt === id && <Icon name="check" size={19} />}
          </button>;
        })}
      </div>}
      <p>{selected === 'pixel' && wearing
        ? short('当前服装会放回衣柜。', 'Bộ đang mặc sẽ được cất vào tủ đồ.')
        : selected === 'pixel' ? short('经典造型的服装是固定的。', 'Mẫu pixel có trang phục cố định.')
        : wearing ? short('保留当前服装。', 'Giữ nguyên bộ đồ bạn đang mặc.')
        : short('随时可以在主菜单更换形象。', 'Bạn có thể đổi lại ở menu chính.')}</p>
      <div className={s.avatarActions}>
        <button type="button" className={s.second} aria-label="Chơi thử trên phố"
          onClick={() => tryOn({style: selected, shirt})}>
          {t('上街试玩', 'Chơi thử trên phố')}
        </button>
        <button type="button" className={s.enter} onClick={() => confirm({style: selected, shirt})}>
          <Icon name={entering ? 'play' : 'check'} size={20} />
          {entering ? t('进入游戏', 'Vào game') : t('保存形象', 'Lưu diện mạo')}
        </button>
      </div>
    </dialog>
  );
}
