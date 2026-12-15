import { describe, expect, it } from 'vitest'
import { formatBalance, formatHoursMinutes } from './format'

describe('formatHoursMinutes', () => {
  it.each([
    [0, '0:00'],
    [5, '0:05'],
    [25, '0:25'],
    [60, '1:00'],
    [90, '1:30'],
    [240, '4:00'],
  ])('shows %i minutes as %s', (minutes, expected) => {
    expect(formatHoursMinutes(minutes)).toBe(expected)
  })

  it('uses a real minus sign for negative amounts', () => {
    expect(formatHoursMinutes(-35)).toBe('−0:35')
  })
})

describe('formatBalance', () => {
  it.each([
    [0, '0:00'],
    [85, '1:25'],
    [1439, '23:59'], // just below 24 hours: still h:mm
    [1440, '1d'], // 24 hours: days, zero hours dropped
    [1499, '1d'], // minutes are not shown at day size
    [1500, '1d 1h'],
    [1560, '1d 2h'],
    [4560, '3d 4h'],
    [4320, '3d'],
    [24 * 1440 + 3 * 60, '24d 3h'],
  ])('shows %i minutes as %s', (minutes, expected) => {
    expect(formatBalance(minutes)).toBe(expected)
  })

  it.each([
    [-35, '−0:35'],
    [-1439, '−23:59'],
    [-1440, '−1d'],
    [-1560, '−1d 2h'],
  ])('shows Debt of %i minutes as %s', (minutes, expected) => {
    expect(formatBalance(minutes)).toBe(expected)
  })
})
