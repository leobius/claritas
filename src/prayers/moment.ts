import type { Season } from '../liturgy/types'
import { specialNow } from '../specials'

export type Sky = 'aurora' | 'dia' | 'ocaso' | 'noite'

export interface PrayerMoment {
  readonly sky: Sky
  readonly title: string
  readonly text: string
  readonly target: { readonly kind: 'oracao' | 'guiada'; readonly id: string }
}

const MINUTES_IN_HOUR = 60
const ANGELUS_WINDOW = 30
const ANGELUS_HOURS = [12, 18] as const
const DAWN = 5
const MORNING_END = 10
const DUSK = 17
const NIGHT = 19

export function skyAt(hour: number): Sky {
  if (hour >= DAWN && hour < MORNING_END) return 'aurora'
  if (hour >= MORNING_END && hour < DUSK) return 'dia'
  return hour >= DUSK && hour < NIGHT ? 'ocaso' : 'noite'
}

function isAngelusTime(minutes: number): boolean {
  return ANGELUS_HOURS.some((hour) => Math.abs(minutes - hour * MINUTES_IN_HOUR) <= ANGELUS_WINDOW)
}

function angelusMoment(sky: Sky, season: Season): PrayerMoment {
  return season === 'pascoa'
    ? { sky, title: 'É hora do Regina Caeli', text: 'No Tempo Pascal ele toma o lugar do Angelus. Reza-se de pé, em um minuto.', target: { kind: 'oracao', id: 'regina-caeli' } }
    : { sky, title: 'É hora do Angelus', text: 'Pare um minuto. O sino da Igreja lembra que o Verbo se fez carne.', target: { kind: 'oracao', id: 'angelus' } }
}

export function prayerMoment(minutes: number, season: Season, todayKey: string): PrayerMoment {
  const hour = Math.floor(minutes / MINUTES_IN_HOUR)
  const sky = skyAt(hour)
  const special = specialNow(todayKey, hour)
  if (special) return { sky, title: special.guiada.titulo, text: special.texto, target: { kind: 'guiada', id: special.guiada.id } }
  if (isAngelusTime(minutes)) return angelusMoment(sky, season)
  if (sky === 'aurora') return { sky, title: 'Oração da manhã', text: 'Antes de tudo, entregue o dia a Deus.', target: { kind: 'guiada', id: 'manha' } }
  if (sky === 'dia') return { sky, title: 'Vinde, Espírito Santo', text: 'Antes de voltar ao estudo ou ao trabalho, peça a luz de Deus.', target: { kind: 'oracao', id: 'vinde-espirito-santo' } }
  return { sky, title: 'Oração da noite', text: 'Agradeça o dia, peça perdão e descanse em paz.', target: { kind: 'guiada', id: 'noite' } }
}
