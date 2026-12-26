import { useDeferredValue, useState } from 'react'
import { useApp } from '../../app/context'
import { CATECHISM_NOTES } from '../../catechism/notes'
import { sectionOf, sectionTitle } from '../../catechism/outline'
import { partOf, PARTS, unitOf, type CatechismPart, type UnitGroup } from '../../catechism/units'
import { HomeRow } from '../home/HomeRow'
import { Icon } from '../ui/Icon'
import { PageHeader } from '../ui/PageHeader'
import { SearchField } from '../ui/SearchField'
import { Segmented } from '../ui/Segmented'
import { CatechismFound } from './CatechismFound'
import { ReadingRow } from '../reading/ReadingRow'

function Group({ group: { title, units }, isOpen }: { readonly group: UnitGroup; readonly isOpen: boolean }) {
  const { open } = useApp()
  return (
    <details className="catechism-group" open={isOpen}>
      <summary>
        <span>{title}</span>
        <small>{units.length} temas</small>
      </summary>
      <ul className="reading-rows">
        {units.map(({ from, title: name, line }) => (
          <ReadingRow key={from} title={name} line={line} onClick={() => open({ kind: 'catecismo-tema', id: String(from) })} />
        ))}
      </ul>
    </details>
  )
}

function Part({ part, current }: { readonly part: CatechismPart; readonly current: number | undefined }) {
  return (
    <div className="catechism-part">
      {part.groups.map((group) => (
        <Group key={group.title} group={group} isOpen={group.units.some(({ from }) => from === current)} />
      ))}
    </div>
  )
}

export function CatechismScreen({ text = '' }: { readonly text?: string }) {
  const { catechismStop, open } = useApp()
  const [query, setQuery] = useState(text)
  const [partId, setPartId] = useState(() => partOf(catechismStop ?? 1).id)
  const wanted = useDeferredValue(query).trim()
  const isAsking = wanted.length > 1 || /^\d$/.test(wanted)
  const part = PARTS.find(({ id }) => id === partId) ?? PARTS[0]
  const section = catechismStop ? sectionOf(catechismStop) : undefined
  return (
    <div className="page catechism-page">
      <PageHeader showBack title="Catecismo" intro={CATECHISM_NOTES.intro} />
      <SearchField value={query} onChange={setQuery} placeholder="Uma palavra ou um número" />
      {isAsking && <CatechismFound query={wanted} />}
      {!isAsking && (
        <>
          {section && <HomeRow media={<Icon name="aprender" />} label="Continuar de onde parou" title={sectionTitle(section)} onClick={() => open({ kind: 'paragrafo', id: String(catechismStop) })} />}
          <Segmented label="Partes do Catecismo" options={PARTS.map(({ id, label }) => ({ id, label }))} value={part.id} onChange={setPartId} />
          <Part key={part.id} part={part} current={section && unitOf(section.from).from} />
          <p className="reading-source">{CATECHISM_NOTES.spelling}</p>
        </>
      )}
    </div>
  )
}
