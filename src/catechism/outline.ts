import stored from './outline.json'
import { LAST_PARAGRAPH, unitOf, type CatechismUnit } from './units'

export interface CatechismSection {
  readonly from: number
  readonly to: number
  readonly title: string
  readonly minutes: number
  readonly isSummary: boolean
}

type StoredSection = readonly [from: number, title: string, minutes: number]

export const SUMMARY = 'Resumindo'
const OPENING = 'Introdução'

const ROWS = (stored as unknown as readonly (readonly StoredSection[])[]).flat()

export const SECTIONS: readonly CatechismSection[] = ROWS.map(([from, title, minutes], index) => ({
  from,
  to: (ROWS[index + 1]?.[0] ?? LAST_PARAGRAPH + 1) - 1,
  title: title || OPENING,
  minutes,
  isSummary: title === SUMMARY,
}))

export function sectionsOf({ from, to }: CatechismUnit): readonly CatechismSection[] {
  return SECTIONS.filter((section) => section.from >= from && section.from <= to)
}

export function sectionOf(paragraph: number): CatechismSection {
  return SECTIONS.findLast(({ from }) => from <= paragraph) ?? SECTIONS[0]
}

export function sectionTitle(section: CatechismSection): string {
  const unit = unitOf(section.from)
  return section.title === OPENING ? unit.title : section.title
}

export interface SectionNeighbors {
  readonly previous: CatechismSection | undefined
  readonly next: CatechismSection | undefined
}

export function sectionNeighbors(section: CatechismSection): SectionNeighbors {
  const index = SECTIONS.indexOf(section)
  return { previous: SECTIONS[index - 1], next: SECTIONS[index + 1] }
}

export function rangeLabel({ from, to }: { readonly from: number; readonly to: number }): string {
  return from === to ? `n. ${from}` : `n. ${from} a ${to}`
}
