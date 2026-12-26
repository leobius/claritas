import { useRef } from 'react'
import { headingsOf, type CatechismParagraph } from '../../catechism/text'

const FEWEST = 3

interface Props {
  readonly paragraphs: readonly CatechismParagraph[]
  readonly onGo: (paragraph: number) => void
}

export function SectionContents({ paragraphs, onGo }: Props) {
  const block = useRef<HTMLDetailsElement>(null)
  const headings = headingsOf(paragraphs)
  if (headings.length < FEWEST) return null
  const go = (paragraph: number) => {
    if (block.current) block.current.open = false
    onGo(paragraph)
  }
  return (
    <details ref={block} className="catechism-group section-contents">
      <summary>
        <span>Nesta parte</span>
        <small>{headings.length} assuntos</small>
      </summary>
      <ul className="reading-rows">
        {headings.map(({ n, title }) => (
          <li key={n}>
            <button type="button" onClick={() => go(n)}>
              {title}
            </button>
          </li>
        ))}
      </ul>
    </details>
  )
}
