const pad = (value: number): string => String(value).padStart(2, '0')

export const formatDate = (value: Date | null | undefined): string => {
  if (!value) return ''
  return `${pad(value.getDate())}.${pad(value.getMonth() + 1)}.${value.getFullYear()}`
}

export const formatDateTime = (value: Date | null | undefined): string => {
  if (!value) return ''
  return `${formatDate(value)}, ${pad(value.getHours())}:${pad(value.getMinutes())}`
}
