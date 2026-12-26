import { useState } from 'react'
import { useApp } from '../../app/context'
import { useLoaded } from '../../app/useLoaded'
import { loadUnitText, withoutMarks, type CatechismParagraph } from '../../catechism/text'
import { sectionOf, sectionTitle } from '../../catechism/outline'
import { unitOf } from '../../catechism/units'
import { Sheet } from '../ui/Sheet'

const FIRST = 3
const SEPARATOR = ' '

async function loadParagraphs(numbers: string): Promise<readonly CatechismParagraph[]> {
  const wanted = numbers.split(SEPARATOR).map(Number)
  const units = await Promise.all(wanted.map((number) => loadUnitText(String(unitOf(number).from))))
  return wanted.flatMap((number, index) => units[index].filter(({ n }) => n === number))
}

function themeOf(number: number): string {
  const section = sectionOf(number)
  return section.isSummary ? unitOf(number).title : sectionTitle(section)
}

function Citing({ paragraph, takesFocus }: { readonly paragraph: CatechismParagraph; readonly takesFocus: boolean }) {
  const { open } = useApp()
  return (
    <li>
      <button type="button" className="citing" autoFocus={takesFocus} onClick={() => open({ kind: 'paragrafo', id: String(paragraph.n) })}>
        <small>
          n. {paragraph.n} · {themeOf(paragraph.n)}
        </small>
        <span>{withoutMarks(paragraph)}</span>
      </button>
    </li>
  )
}

interface Props {
  readonly title: string
  readonly numbers: readonly number[]
  readonly onClose: () => void
}

export function CitingSheet({ title, numbers, onClose }: Props) {
  const [isWhole, setIsWhole] = useState(false)
  const { value: paragraphs, hasFailed } = useLoaded(numbers.join(SEPARATOR), loadParagraphs)
  const isShort = numbers.length <= FIRST + 1
  return (
    <Sheet title="No Catecismo" onClose={onClose}>
      <p className="card-text">O que a Igreja ensina ao citar {title}.</p>
      <div className="sheet-text" aria-busy={!paragraphs && !hasFailed}>
        {hasFailed && <p className="card-text">O texto não abriu. Feche o app e abra de novo.</p>}
        <ul className="citing-list">
          {(isWhole || isShort ? paragraphs : paragraphs?.slice(0, FIRST))?.map((paragraph, index) => (
            <Citing key={paragraph.n} paragraph={paragraph} takesFocus={isWhole && index === FIRST} />
          ))}
        </ul>
        {!isWhole && !isShort && paragraphs && (
          <button type="button" className="button secondary" onClick={() => setIsWhole(true)}>
            Ver mais {numbers.length - FIRST}
          </button>
        )}
      </div>
    </Sheet>
  )
}
