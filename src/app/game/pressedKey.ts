// Vietnamese input methods can report "Process" or a composed character instead of
// the letter on the key. Fall back to the key's position so WASD and shortcuts still work.
export function pressedKey({ key, code = '' }: { key: string; code?: string }) {
  const position = /^(?:Key|Digit)([A-Z0-9])$/.exec(code)?.[1];
  return (position && !/^[a-z0-9]$/i.test(key) ? position : key).toLowerCase();
}
