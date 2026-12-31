import { memo, useEffect, useRef, useState } from 'react';
import c from './Sprites.module.css';
import type { Game } from './model';
import { currentAvatar, playerLook, type Avatar, type Style } from '../thanh-pho-dodo/avatar';
import { Chibi } from '../thanh-pho-dodo/Chibi';

/** Tiểu Tuyết. Rows: 0 away from the camera, 1 sideways, 2 facing the camera. */
export const HeroSprite = memo(function HeroSprite({ game, avatar = currentAvatar(game), shirt, row, walking = false, left = false, coat = false, greeting, still }: {
  game: Game;
  avatar?: Style;
  shirt?: Avatar['shirt'];
  row: number;
  walking?: boolean;
  left?: boolean;
  coat?: boolean;
  greeting?: boolean;
  still?: boolean;
}) {
  if (avatar !== 'pixel') {
    return <Chibi styleId={avatar} look={playerLook(game, shirt)} greeting={greeting} still={still}
      walking={walking} view={row === 1 ? (left ? 3 : 1) : row === 0 ? 2 : 0} />;
  }
  return <em aria-hidden className={c.hero} data-still={still} data-walking={walking} data-left={left} data-coat={coat}
    style={{ backgroundPositionY: (walking ? row + 3 : row) * 20 + '%' }} />;
});

// The other residents are drawn facing left.
const facesRight = new Set([20, 22, 24, 25, 26, 27, 28, 30]);
// Map positions refresh every 100 ms. A longer jump is a new location, not a step.
const pause = 220, jump = 60;

/** A resident walks whenever their map position changes and breathes otherwise. */
export function ResidentSprite({ tile, x, y }: { tile: number; x: number; y: number }) {
  const last = useRef({ x, y });
  const [move, setMove] = useState<{ walking: boolean; left?: boolean }>({ walking: false });
  useEffect(() => {
    const dx = x - last.current.x, dy = y - last.current.y;
    last.current = { x, y };
    if ((!dx && !dy) || Math.hypot(dx, dy) > jump) {
      setMove(m => m.walking ? { ...m, walking: false } : m);
      return;
    }
    setMove(m => {
      const left = Math.abs(dx) > 0.5 ? dx < 0 : m.left;
      return m.walking && m.left === left ? m : { walking: true, left };
    });
    const timer = window.setTimeout(() => setMove(m => ({ ...m, walking: false })), pause);
    return () => window.clearTimeout(timer);
  }, [x, y]);
  return <em aria-hidden className={c.resident} data-walking={move.walking}
    data-flip={move.left !== undefined && move.left === facesRight.has(tile)}
    style={{ backgroundImage: `url('/game/anim/resident-${tile}.webp')`, animationDelay: -(tile % 9) * 0.32 + 's' }} />;
}
