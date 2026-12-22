import type { Celebration, LiturgicalDay } from './types'

export function celebrationsOf(day: LiturgicalDay): readonly Celebration[] {
  return [...(day.celebration ? [day.celebration] : []), ...day.commemorations, ...day.devotions]
}

export function leadCelebration(day: LiturgicalDay): Celebration | undefined {
  return day.celebration ?? day.commemorations[0] ?? (day.isSunday ? undefined : day.devotions[0])
}

export function isMajorFeast(day: LiturgicalDay): boolean {
  return day.celebration?.rank === 'solenidade' || day.celebration?.rank === 'festa'
}
