import { pressedKey } from '../pressedKey';

const directions: Record<string, [number, number]> = {
  arrowleft: [-1, 0], a: [-1, 0], arrowright: [1, 0], d: [1, 0],
  arrowup: [0, -1], w: [0, -1], arrowdown: [0, 1], s: [0, 1],
};

// Prefer the next button in the same row or column, including on narrow screens.
function adjacent(buttons: HTMLButtonElement[], current: number, [dx, dy]: [number, number]) {
  if (current < 0) return buttons[0];
  const origin = buttons[current].getBoundingClientRect();
  let best = Infinity;
  let next: HTMLButtonElement | undefined;
  for (const button of buttons) {
    const rect = button.getBoundingClientRect();
    const x = (rect.left + rect.right - origin.left - origin.right) / 2;
    const y = (rect.top + rect.bottom - origin.top - origin.bottom) / 2;
    const forward = x * dx + y * dy;
    const score = forward + 3 * Math.abs(x * dy - y * dx);
    if (forward > 1 && score < best) {
      next = button;
      best = score;
    }
  }
  return next ?? buttons[(current + dx + dy + buttons.length) % buttons.length];
}

export function handleGameKey(event: KeyboardEvent, root: HTMLElement) {
  if (event.defaultPrevented || event.isComposing || event.ctrlKey || event.altKey || event.metaKey || event.shiftKey) return;
  const target = event.target;
  if (!(target instanceof HTMLElement) || target.isContentEditable || target.closest('input, textarea, select')) return;
  if (target !== document.body && target !== document.documentElement && !root.contains(target)) return;
  const key = pressedKey(event);
  if (event.repeat && key === 'enter' && target.matches('button[data-choice], button[data-game-submit], button[data-pick]')) {
    event.preventDefault();
    return;
  }
  const direction = directions[key];
  const digit = /^[0-9]$/.test(key);
  if (!digit && !direction && !['enter', 'e', 'r', 'backspace'].includes(key)) return;

  // A modal owns its keys even if it contains no answers (map, pause menu).
  const modal = Array.from(root.querySelectorAll<HTMLElement>('dialog[open], [role="dialog"][aria-modal="true"]')).at(-1);
  if (modal?.dataset?.farmMap !== undefined) return;
  const scope = target.closest('details[open]') ?? modal ?? root;
  const visible = (selector: string) => Array.from(scope.querySelectorAll<HTMLButtonElement>(selector))
    .filter(b => b.getClientRects().length);
  const action = (name: string) => visible('button[data-game-' + name + ']:enabled')[0];
  let button: HTMLButtonElement | undefined;
  if (key === 'r' || key === 'backspace') {
    button = key === 'r' && target instanceof HTMLButtonElement && target.hasAttribute('data-game-repeat')
      ? target : action(key === 'r' ? 'repeat' : 'undo');
  } else if (key === 'enter' || key === 'e') {
    // Tab + Enter always activates the focused control, including hints and audio.
    if (key === 'enter' && target.closest('button, a, summary') && !target.matches(':disabled')) return;
    if (key === 'e' && !modal && !scope.querySelector('[data-game-round]')) return;
    button = action('submit') ?? (target instanceof HTMLButtonElement && !target.disabled ? target : undefined);
  } else {
    if (direction && !modal && !scope.querySelector('[data-game-round]')) return;
    const choices = visible('button[data-choice], button[data-pick]');
    if (digit) {
      // Keep the numbering stable as used word tiles and purchased products become disabled.
      button = choices[(Number(key) || 10) - 1];
    } else {
      const enabled = choices.filter(b => !b.disabled);
      if (enabled.length) button = adjacent(enabled, enabled.indexOf(target as HTMLButtonElement), direction);
      else button = action('submit');
    }
  }
  if (!button) return;
  event.preventDefault();
  event.stopPropagation();
  if (button.disabled || (event.repeat && !direction)) return;
  if (direction) button.focus();
  else button.click();
}
