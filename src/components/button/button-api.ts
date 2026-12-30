export type EmblaButtonAppearance =
  | 'accent'
  | 'filled'
  | 'filled-outlined'
  | 'outlined'
  | 'plain';

export type EmblaButtonVariant =
  | 'neutral'
  | 'brand'
  | 'success'
  | 'warning'
  | 'danger';

export type EmblaButtonSize = 'xs' | 's' | 'm' | 'l' | 'xl';

export function normalizeButtonAppearance(
  value: string | null
): EmblaButtonAppearance {
  return value === 'filled' ||
    value === 'filled-outlined' ||
    value === 'outlined' ||
    value === 'plain' ||
    value === 'accent'
    ? value
    : 'accent';
}

export function normalizeButtonVariant(
  value: string | null
): EmblaButtonVariant {
  return value === 'brand' ||
    value === 'success' ||
    value === 'warning' ||
    value === 'danger'
    ? value
    : 'neutral';
}

export function resolveButtonVariant(
  value: string | null
): EmblaButtonVariant | null {
  if (value === null) return null;
  if (
    value === 'neutral' ||
    value === 'brand' ||
    value === 'success' ||
    value === 'warning' ||
    value === 'danger'
  ) {
    return value;
  }
  return 'neutral';
}

export function normalizeButtonSize(value: string | null): EmblaButtonSize {
  return value === 'xs' ||
    value === 's' ||
    value === 'l' ||
    value === 'xl' ||
    value === 'm'
    ? value
    : 'm';
}
