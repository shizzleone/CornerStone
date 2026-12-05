export function cn(...inputs: unknown[]): string {
  return inputs
    .flat(Infinity)
    .filter((x): x is string => typeof x === 'string' && x.length > 0)
    .join(' ');
}
