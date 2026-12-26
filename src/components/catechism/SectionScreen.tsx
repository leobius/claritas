import { useRef, useState } from 'react'
import { useApp } from '../../app/context'
import { useArrival } from '../../app/useArrival'
import { useLoaded } from '../../app/useLoaded'
import { usePlaceInView } from '../../app/usePlaceInView'
import { CATECHISM_NOTES } from '../../catechism/notes'
import { rangeLabel, sectionNeighbors, sectionOf, sectionTitle, type CatechismSection } from '../../catechism/outline'
import { plainWordsFor } from '../../catechism/plainWords'
import { loadUnitText, withoutMarks, type CatechismParagraph } from '../../catechism/text'
import { paragraphOf, partOf, unitOf } from '../../catechism/units'
import { PickBar } from '../reading/PickBar'
import { ReadingBar } from '../reading/ReadingBar'
import { ReadingRow } from '../reading/ReadingRow'
import { EmptyState } from '../ui/EmptyState'
import { PageHeader } from '../ui/PageHeader'
import { CatechismScreen } from './CatechismScreen'
import { ParagraphView } from './ParagraphView'
import { SectionContents } from './SectionContents'

interface ParagraphsProps {
  readonly paragraphs: readonly CatechismParagraph[]
  readonly wanted: number
}

function Paragraphs({ paragraphs, wanted }: ParagraphsProps) {
  const { updateCatechismStop } = useApp()
  const root = useRef<HTMLDivElement>(null)
  const [pickedNumber, setPickedNumber] = useState<number | null>(null)
  const picked = paragraphs.find(({ n }) => n === pickedNumber)
  usePlaceInView(root, (place) => updateCatechismStop(() => Number(place)))
  useArrival(() => {
    updateCatechismStop(() => wanted)
    root.current?.querySelector('[data-wanted]')?.scrollIntoView({ block: 'start', behavior: 'instant' })
  })
  const goTo = (paragraph: number) => {
    const heading = root.current?.querySelector<HTMLElement>(`h2[data-place="${paragraph}"]`)
    heading?.scrollIntoView({ block: 'start', behavior: 'instant' })
    heading?.focus({ preventScroll: true })
  }
  return (
    <div ref={root} className="catechism-text">
      <SectionContents paragraphs={paragraphs} onGo={goTo} />
      {paragraphs.map((paragraph) => (
        <ParagraphView
          key={paragraph.n}
          paragraph={paragraph}
          isWanted={paragraph.n === wanted && paragraph !== paragraphs[0]}
          isPicked={paragraph === picked}
          onPick={() => setPickedNumber(paragraph === picked ? null : paragraph.n)}
        />
      ))}
      {picked && (
        <PickBar title={`Catecismo, n. ${picked.n}`} text={withoutMarks(picked)} credit={CATECHISM_NOTES.credit} type="catecismo" id={String(picked.n)} onClose={() => setPickedNumber(null)} />
      )}
    </div>
  )
}

interface TextProps {
  readonly section: CatechismSection
  readonly wanted: number
}

function SectionText({ section, wanted }: TextProps) {
  const { value, hasFailed } = useLoaded(String(unitOf(section.from).from), loadUnitText)
  if (hasFailed) return <EmptyState icon="aprender" title="O texto não abriu">Feche o app e abra de novo.</EmptyState>
  if (!value) return <div className="catechism-text" aria-busy="true" />
  return <Paragraphs paragraphs={value.filter(({ n }) => n >= section.from && n <= section.to)} wanted={wanted} />
}

function PlainWords({ section }: { readonly section: CatechismSection }) {
  const { open } = useApp()
  const words = plainWordsFor(section)
  if (words.length === 0) return null
  return (
    <section aria-labelledby="palavras-simples">
      <h2 id="palavras-simples">Em palavras simples</h2>
      <ul className="reading-rows">
        {words.map(({ title, line, page }) => (
          <ReadingRow key={title} title={title} line={line} onClick={() => open(page)} />
        ))}
      </ul>
    </section>
  )
}

function Neighbor({ section, label, side }: { readonly section: CatechismSection; readonly label: string; readonly side: 'antes' | 'depois' }) {
  const { replace } = useApp()
  return (
    <button type="button" className="chapter-neighbor" data-side={side} onClick={() => replace({ kind: 'paragrafo', id: String(section.from) })}>
      <small>{label}</small>
      <strong>{nameOf(section)}</strong>
    </button>
  )
}

const nameOf = (section: CatechismSection) => (section.isSummary ? section.title : sectionTitle(section))

export function SectionScreen({ id }: { readonly id: string }) {
  const { catechismStop, replace } = useApp()
  const paragraph = paragraphOf(id)
  if (!paragraph) return <CatechismScreen />
  const section = sectionOf(paragraph)
  const unit = unitOf(paragraph)
  const title = sectionTitle(section)
  const { previous, next } = sectionNeighbors(section)
  const isHere = catechismStop !== null && catechismStop >= section.from && catechismStop <= section.to
  return (
    <article className="page catechism-page">
      <PageHeader showBack eyebrow={title === unit.title ? partOf(paragraph).title : unit.title} title={title} intro={`${rangeLabel(section)} · ${section.minutes} min`} />
      <ReadingBar
        title={unit.title}
        detail={`n. ${isHere ? catechismStop : paragraph}`}
        list={{ label: 'Ver o tema', onOpen: () => replace({ kind: 'catecismo-tema', id: String(unit.from) }) }}
        next={next && { label: nameOf(next), onOpen: () => replace({ kind: 'paragrafo', id: String(next.from) }) }}
      />
      <SectionText section={section} wanted={paragraph} />
      <PlainWords section={section} />
      <nav className="chapter-nav" aria-label="Outras partes">
        {previous && <Neighbor section={previous} label="Anterior" side="antes" />}
        {next && <Neighbor section={next} label="Próximo" side="depois" />}
      </nav>
      <p className="reading-source">{CATECHISM_NOTES.spelling}</p>
    </article>
  )
}
