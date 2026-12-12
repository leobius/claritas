import type { Prayer } from '../../prayers/types'

function pairsOf(pt: readonly string[], la: readonly string[]): readonly (readonly [string, string])[] {
  const length = Math.max(pt.length, la.length)
  return Array.from({ length }, (_, i) => [pt[i] ?? '', la[i] ?? ''] as const)
}

export function PrayerText({ prayer }: { readonly prayer: Prayer }) {
  const latin = prayer.latim
  return (
    <section className={latin ? 'prayer-text is-bilingual' : 'prayer-text'} aria-label="Texto da oração">
      {latin && (
        <div className="verse verse-head" aria-hidden="true">
          <p>Português</p>
          <p>Latim</p>
        </div>
      )}
      {latin
        ? pairsOf(prayer.texto, latin).map(([pt, la], index) => (
            <div key={`${index}-${pt.slice(0, 10)}`} className="verse">
              {pt && <p lang="pt-BR">{pt}</p>}
              {la && <p lang="la" className="latin">{la}</p>}
            </div>
          ))
        : prayer.texto.map((line, index) => (
            <div key={`${index}-${line.slice(0, 10)}`} className="verse">
              <p>{line}</p>
            </div>
          ))}
    </section>
  )
}
