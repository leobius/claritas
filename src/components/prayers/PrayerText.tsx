import { useMemo } from 'react'
import { passagesOf } from '../../prayers/spoken'
import { latinPassagesOf } from '../../prayers/spokenLatin'
import type { Prayer } from '../../prayers/types'
import { SpokenPassage, type Verse } from './SpokenPassage'

function versesOf({ texto, latim = [] }: Prayer): readonly Verse[] {
  return Array.from({ length: Math.max(texto.length, latim.length) }, (_, index) => ({ pt: texto[index] ?? '', la: latim[index] }))
}

export function PrayerText({ prayer }: { readonly prayer: Prayer }) {
  const passages = useMemo(() => passagesOf(prayer), [prayer])
  const latin = useMemo(() => latinPassagesOf(prayer), [prayer])
  const verses = versesOf(prayer)
  return (
    <section className={prayer.latim ? 'prayer-text is-bilingual' : 'prayer-text'} aria-label="Texto da oração">
      {prayer.latim && (
        <div className="verse verse-head" aria-hidden="true">
          <p>Português</p>
          <p>Latim</p>
        </div>
      )}
      {passages.map((passage, index) => (
        <SpokenPassage key={`${prayer.id}-${passage.verso}`} passage={passage} latin={latin[index]} verses={verses.slice(passage.verso, passages[index + 1]?.verso)} />
      ))}
    </section>
  )
}
