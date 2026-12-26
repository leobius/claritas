import { useMemo } from 'react'
import { passagesOf } from '../../prayers/spoken'
import { latinPassagesOf } from '../../prayers/spokenLatin'
import type { Prayer } from '../../prayers/types'
import type { RosaryLanguage } from '../../rosary/language'
import { SpokenPassage, type Verse } from './SpokenPassage'

interface Props {
  readonly prayer: Prayer
  readonly language?: RosaryLanguage
}

const LOOK: Readonly<Record<RosaryLanguage | 'ambas', string>> = { portugues: 'prayer-text', latim: 'prayer-text is-latin', ambas: 'prayer-text is-bilingual' }

function versesOf({ texto, latim = [] }: Prayer): readonly Verse[] {
  return Array.from({ length: Math.max(texto.length, latim.length) }, (_, index) => ({ pt: texto[index] ?? '', la: latim[index] }))
}

export function PrayerText({ prayer, language }: Props) {
  const passages = useMemo(() => passagesOf(prayer), [prayer])
  const latin = useMemo(() => latinPassagesOf(prayer), [prayer])
  const isInPortuguese = language === 'portugues' || !prayer.latim
  const isLatinFirst = language === 'latim' && !isInPortuguese
  const verses = isInPortuguese ? prayer.texto.map((pt) => ({ pt })) : versesOf(prayer)
  return (
    <section className={LOOK[isInPortuguese ? 'portugues' : (language ?? 'ambas')]} aria-label="Texto da oração">
      {!isInPortuguese && !language && (
        <div className="verse verse-head" aria-hidden="true">
          <p>Português</p>
          <p>Latim</p>
        </div>
      )}
      {passages.map((passage, index) => (
        <SpokenPassage
          key={`${prayer.id}-${passage.verso}`}
          passage={isLatinFirst && prayer.latim?.[passage.verso] ? undefined : passage}
          latin={isInPortuguese ? undefined : latin[index]}
          start={passage.verso}
          verses={verses.slice(passage.verso, passages[index + 1]?.verso)}
          isLatinFirst={isLatinFirst}
        />
      ))}
    </section>
  )
}
