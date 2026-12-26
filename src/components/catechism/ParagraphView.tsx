import { useEffect, useMemo, useRef, useState, type MouseEvent } from 'react'
import { markNumbers, splitMarks, type CatechismParagraph } from '../../catechism/text'
import { Passages } from './Passages'

interface MarkedProps {
  readonly text: string
  readonly marks: ReadonlySet<number>
  readonly onNote: () => void
}

function Marked({ text, marks, onNote }: MarkedProps) {
  return splitMarks(text, marks).map((part, index) =>
    part.isMark ? (
      <button key={index} type="button" className="note-mark" aria-label={`Nota ${part.text}`} onClick={onNote}>
        <sup>{part.text}</sup>
      </button>
    ) : (
      part.text
    ),
  )
}

function notesLabel({ biblia = [], notas = [] }: CatechismParagraph): string {
  if (biblia.length === 0) return 'Notas'
  return notas.length === 0 ? 'Na Bíblia' : 'Na Bíblia e notas'
}

interface NotesProps {
  readonly paragraph: CatechismParagraph
  readonly isOpen: boolean
  readonly onToggle: () => void
}

function Notes({ paragraph, isOpen, onToggle }: NotesProps) {
  const block = useRef<HTMLDivElement>(null)
  const panel = `notas-${paragraph.n}`
  const { biblia = [], notas = [] } = paragraph
  useEffect(() => {
    if (isOpen) block.current?.scrollIntoView({ block: 'nearest' })
  }, [isOpen])
  if (biblia.length + notas.length === 0) return null
  return (
    <div ref={block} className="paragraph-notes">
      <button type="button" className="notes-toggle" aria-expanded={isOpen} aria-controls={panel} onClick={onToggle}>
        {notesLabel(paragraph)}
      </button>
      <div id={panel} hidden={!isOpen}>
        {isOpen && biblia.length > 0 && <Passages passages={biblia} />}
        {isOpen && notas.length > 0 && (
          <ul className="note-list">
            {notas.map(([number, text]) => (
              <li key={number}>
                <sup>{number}</sup> {text}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}

function Tables({ tables = [] }: { readonly tables: CatechismParagraph['quadro'] }) {
  return tables.map(([title, text]) => (
    <details key={title} className="catechism-group">
      <summary>
        <span>{title}</span>
      </summary>
      <p className="catechism-table">{text}</p>
    </details>
  ))
}

interface Props {
  readonly paragraph: CatechismParagraph
  readonly isWanted: boolean
  readonly isPicked: boolean
  readonly onPick: () => void
}

const isBusy = ({ target }: MouseEvent) => window.getSelection()?.isCollapsed === false || (target instanceof Element && target.closest('button, .paragraph-notes') !== null)

export function ParagraphView({ paragraph, isWanted, isPicked, onPick }: Props) {
  const marks = useMemo(() => markNumbers(paragraph), [paragraph])
  const [isOpen, setIsOpen] = useState(false)
  const { n, antes = [], texto, quadro } = paragraph
  const openNotes = () => setIsOpen(true)
  return (
    <>
      {antes.map(([kind, text]) =>
        kind === 'epigrafe' ? (
          <blockquote key={text} className="catechism-epigraph">
            <Marked text={text} marks={marks} onNote={openNotes} />
          </blockquote>
        ) : (
          <h2 key={text} className="catechism-heading" data-place={n} tabIndex={-1}>
            <Marked text={text} marks={marks} onNote={openNotes} />
          </h2>
        ),
      )}
      <section id={`cic-${n}`} className="catechism-paragraph" data-place={n} data-wanted={isWanted || undefined} data-picked={isPicked || undefined} aria-label={`Parágrafo ${n}`} onClick={(event) => !isBusy(event) && onPick()}>
        <button type="button" className="paragraph-number" aria-pressed={isPicked} aria-label={`Escolher o parágrafo ${n}`} onClick={onPick}>
          {n}
        </button>
        {texto.map(([kind, text], index) => (
          <p key={index} data-kind={kind || undefined}>
            <Marked text={text} marks={marks} onNote={openNotes} />
          </p>
        ))}
        <Notes paragraph={paragraph} isOpen={isOpen} onToggle={() => setIsOpen(!isOpen)} />
      </section>
      <Tables tables={quadro} />
    </>
  )
}
