import type { Game } from '../life/model';
import type { Look } from './boutique';

// Numeric styles match the four head layers in the boutique sprite sheet.
export const avatars = [0, 1, 2, 3, 'pixel'] as const;
export const shirts = [0, 1, 2, 4] as const;
export type Style = typeof avatars[number];
export type Avatar = { style: Style; shirt: typeof shirts[number] };

export function validAvatar(value: unknown): value is Avatar {
  if (!value || typeof value !== 'object' || !('style' in value) || !('shirt' in value)) return false;
  return avatars.some(id => id === value.style) && shirts.some(id => id === value.shirt);
}

export function firstPlay(g: Game) {
  return g.rev === 0 && g.dodoAvatar === undefined;
}

export function currentAvatar(g: Game): Style {
  if (typeof g.dodoAvatar?.style === 'number') return g.dodoAvatar.style;
  return firstPlay(g) || g.dodoSeasons?.boutique?.wearing ? 0 : 'pixel';
}

export function playerLook(g: Game, shirt = g.dodoAvatar?.shirt): Look {
  return g.dodoSeasons?.boutique?.wearing ?? [shirt ?? 0, 1, 1, 0];
}

export function dollStyle(g: Game) {
  const style = currentAvatar(g);
  return style === 'pixel' ? 0 : style;
}

export function chooseAvatar(g: Game, avatar: Avatar): Game {
  if (!validAvatar(avatar)) return g;
  const { style, shirt } = avatar;
  if (g.dodoAvatar?.style === style && g.dodoAvatar.shirt === shirt && currentAvatar(g) === style) return g;
  const next = { ...g, dodoAvatar: { style, shirt }, rev: g.rev + 1 };
  // The original pixel sheet has its own fixed outfit. Keep all owned items.
  const seasons = g.dodoSeasons;
  if (style === 'pixel' && seasons?.boutique?.wearing) {
    const boutique = { ...seasons.boutique };
    delete boutique.wearing;
    next.dodoSeasons = { ...seasons, boutique };
  }
  return next;
}
