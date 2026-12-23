import type { Intention } from '../storage/intentions'
import { INTENTION_PRAYERS } from './prayers'
import type { IntentionPrayer } from './types'

const NAME_SLOT = '{nome}'

export function prayerFor({ nome, tipo }: Pick<Intention, 'nome' | 'tipo'>): IntentionPrayer {
  const prayer = INTENTION_PRAYERS.find((item) => item.id === tipo)
  if (!prayer) throw new Error(`Sem oração para ${tipo}`)
  return { ...prayer, oracao: prayer.oracao.split(NAME_SLOT).join(nome) }
}

export function remembersToday({ tipo, dia }: Pick<Intention, 'tipo' | 'dia'>, todayKey: string): boolean {
  return tipo === 'partiu' && dia !== undefined && todayKey.endsWith(dia)
}
