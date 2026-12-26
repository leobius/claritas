import { useMemo } from 'react'
import { useApp } from '../../app/context'
import { useLoaded } from '../../app/useLoaded'
import { findParagraphs, findThemes, loadReadyCatechism, type ReadyParagraph } from '../../catechism/find'
import { rangeLabel } from '../../catechism/outline'
import { paragraphOf, unitOf } from '../../catechism/units'
import { TextHits, type TextHit } from '../reading/TextHits'
import { ReadingRow } from '../reading/ReadingRow'

const THEMES_SHOWN = 6

function hitOf({ number }: ReadyParagraph): TextHit {
  return { id: String(number), label: `n. ${number} · ${unitOf(number).title}`, page: { kind: 'paragrafo', id: String(number) } }
}

function Hits({ query }: { readonly query: string }) {
  const { value: ready, hasFailed } = useLoaded('tudo', loadReadyCatechism)
  const found = useMemo(() => ready && findParagraphs(query, ready), [query, ready])
  return <TextHits query={query} found={found} hitOf={hitOf} hasFailed={hasFailed} unit="parágrafos" nothing="Nenhum parágrafo com essas palavras. Tente uma palavra só." />
}

function Themes({ query }: { readonly query: string }) {
  const { open } = useApp()
  const { units, sections } = useMemo(() => findThemes(query), [query])
  if (units.length + sections.length === 0) return null
  return (
    <section aria-labelledby="nos-temas">
      <h2 id="nos-temas">Temas</h2>
      <ul className="reading-rows">
        {units.slice(0, THEMES_SHOWN).map(({ from, title, line }) => (
          <ReadingRow key={from} title={title} line={line} onClick={() => open({ kind: 'catecismo-tema', id: String(from) })} />
        ))}
        {sections.slice(0, THEMES_SHOWN - Math.min(units.length, THEMES_SHOWN)).map((section) => (
          <ReadingRow key={section.from} title={section.title} line={`${unitOf(section.from).title} · ${rangeLabel(section)}`} onClick={() => open({ kind: 'paragrafo', id: String(section.from) })} />
        ))}
      </ul>
    </section>
  )
}

export function CatechismFound({ query }: { readonly query: string }) {
  const { open } = useApp()
  const number = paragraphOf(query)
  if (number) {
    return (
      <ul className="reading-rows">
        <ReadingRow title={`Ir para o n. ${number}`} line={unitOf(number).title} onClick={() => open({ kind: 'paragrafo', id: String(number) })} />
      </ul>
    )
  }
  return (
    <>
      <Themes query={query} />
      <Hits query={query} />
    </>
  )
}
