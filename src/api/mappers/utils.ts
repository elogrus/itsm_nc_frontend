/** Мапперы устойчивы к «кривым» данным: бекенд может прислать null или число вместо строки. */
export const asString = (value: unknown, fallback = ''): string =>
  typeof value === 'string' ? value : fallback

export const asNullableString = (value: unknown): string | null =>
  typeof value === 'string' ? value : null

export const asNumber = (value: unknown, fallback = 0): number =>
  typeof value === 'number' && Number.isFinite(value) ? value : fallback

export const asBoolean = (value: unknown, fallback = false): boolean =>
  typeof value === 'boolean' ? value : fallback

export const asArray = <T>(value: unknown): T[] => (Array.isArray(value) ? (value as T[]) : [])

export const asId = (value: unknown): string => {
  if (typeof value === 'string' || typeof value === 'number') return String(value)
  return ''
}

export const asNullableId = (value: unknown): string | null => {
  if (value === null || value === undefined) return null
  return asId(value) || null
}

export const asNullableDate = (value: unknown): Date | null => {
  if (typeof value !== 'string' && typeof value !== 'number') return null

  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? null : date
}

export const asDate = (value: unknown): Date => asNullableDate(value) ?? new Date(0)

export const asJsonObject = (value: unknown): Record<string, unknown> =>
  value && typeof value === 'object' && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : {}

/** Безопасный lookup для enum-полей. */
export const mapEnum = <T extends string>(
  dictionary: Record<string, T>,
  value: unknown,
  fallback: T,
): T => dictionary[asString(value)] ?? fallback
