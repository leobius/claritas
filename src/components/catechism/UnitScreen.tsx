import { useApp } from '../../app/context'
import { CATECHISM_NOTES } from '../../catechism/notes'
import { rangeLabel, sectionOf, sectionsOf, type CatechismSection } from '../../catechism/outline'
import { paragraphOf, partOf, unitOf } from '../../catechism/units'
import { HomeRow } from '../home/HomeRow'
import { Icon } from '../ui/Icon'
import { PageHeader } from '../ui/PageHeader'
import { ReadingRow } from '../reading/ReadingRow'
import { CatechismScreen } from './CatechismScreen'
import { SectionScreen } from './SectionScreen'

const lineOf = (section: CatechismSection) => `${rangeLabel(section)} · ${section.minutes} min`

function Sections({ sections }: { readonly sections: readonly CatechismSection[] }) {
  const { catechismStop, open } = useApp()
  const current = catechismStop === null ? undefined : sectionOf(catechismStop)
  return (
    <ul className="reading-rows">
      {sections.map((section) => (
        <ReadingRow key={section.from} title={section.title} line={lineOf(section)} isCurrent={section === current} onClick={() => open({ kind: 'paragrafo', id: String(section.from) })} />
      ))}
    </ul>
  )
}

export function UnitScreen({ id }: { readonly id: string }) {
  const { open } = useApp()
  const paragraph = paragraphOf(id)
  if (!paragraph) return <CatechismScreen />
  const unit = unitOf(paragraph)
  const sections = sectionsOf(unit)
  if (sections.length === 1) return <SectionScreen id={id} />
  const summary = sections.find(({ isSummary }) => isSummary)
  return (
    <div className="page catechism-page">
      <PageHeader showBack eyebrow={partOf(unit.from).title} title={unit.title} intro={unit.line} />
      {summary && <HomeRow media={<Icon name="estrela" />} label={CATECHISM_NOTES.summary} title={`${summary.title} · ${summary.minutes} min`} onClick={() => open({ kind: 'paragrafo', id: String(summary.from) })} />}
      <Sections sections={sections.filter(({ isSummary }) => !isSummary)} />
    </div>
  )
}
