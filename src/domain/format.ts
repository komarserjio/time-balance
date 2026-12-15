const MINUS = '−'
const MINUTES_PER_DAY = 24 * 60

const pad2 = (n: number) => String(n).padStart(2, '0')

/** A Duration or amount of minutes as `h:mm`, e.g. 25 → `0:25`, 90 → `1:30`. */
export function formatHoursMinutes(minutes: number): string {
  const abs = Math.abs(minutes)
  const sign = minutes < 0 ? MINUS : ''
  return `${sign}${Math.floor(abs / 60)}:${pad2(abs % 60)}`
}

/**
 * The Balance for display: `h:mm` below 24 hours; from 24 hours up, days and
 * whole hours (`3d 4h`), dropping zero hours (`3d`). Negative values get a
 * real minus sign (`−1d 2h`).
 */
export function formatBalance(minutes: number): string {
  const abs = Math.abs(minutes)
  if (abs < MINUTES_PER_DAY) return formatHoursMinutes(minutes)
  const sign = minutes < 0 ? MINUS : ''
  const days = Math.floor(abs / MINUTES_PER_DAY)
  const hours = Math.floor((abs % MINUTES_PER_DAY) / 60)
  return `${sign}${days}d${hours ? ` ${hours}h` : ''}`
}
