import type { RosaryStep } from '../content/learn/rosaryWalk'
import { prayerById } from '../prayers'
import { latinPassagesOf } from '../prayers/spokenLatin'
import type { RosaryMysterySet } from '../prayers/types'
import { meditationClip } from './clipOf'
import type { RosaryLanguage } from './language'
import { latinMystery, MEANINGS } from './latinWords'
import { answersFrom, contemplation, IN_PORTUGUESE, mysteryClip, prayerLines, type Draft, type Wording } from './script'

function anotherTake(clipe: string, variant: number): string {
  if (variant === 1) return clipe
  return clipe.endsWith('-responde') ? `latim-ave-maria-v${variant}-responde` : `latim-ave-maria-v${variant}`
}

function latinPrayer(prayerId: string, variant: number): readonly Draft[] {
  const prayer = prayerById(prayerId)
  const passage = prayer && latinPassagesOf(prayer)[0]
  if (!passage) return prayerLines(prayerId, variant)
  const answers = answersFrom(prayerId)
  return passage.linhas.map(({ tipo, texto, verso, clipe = '' }, index) => ({
    tipo,
    texto,
    verso,
    parte: answers === undefined ? 'juntos' : verso < answers ? 'puxa' : 'responde',
    clipe: prayerId === 'ave-maria' ? anotherTake(clipe, variant) : clipe,
    lingua: 'la',
    sentido: MEANINGS[prayerId]?.[index],
  }))
}

function latinAnnouncement({ titulo }: RosaryStep, set: RosaryMysterySet, index: number, intention?: string): readonly Draft[] {
  const [announcement, title] = latinMystery(set.id, index)
  const spoken = { parte: 'juntos', clipe: `latim-${mysteryClip(set, index)}`, lingua: 'la' } as const
  return [
    { ...spoken, tipo: 'anuncio', texto: announcement, sentido: titulo },
    { ...spoken, tipo: 'titulo', texto: title, sentido: set.misterios[index].titulo },
    ...contemplation(set.misterios[index], meditationClip(mysteryClip(set, index)), intention),
  ]
}

export const WORDINGS: Readonly<Record<RosaryLanguage, Wording>> = {
  portugues: IN_PORTUGUESE,
  latim: { mystery: latinAnnouncement, prayer: latinPrayer },
}
