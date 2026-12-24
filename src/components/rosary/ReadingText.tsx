import { memo, useEffect, useMemo, useRef } from 'react'
import { splitHolyName, type Line } from '../../rosary/script'

const FREE_MS = 4000
const ANCHOR = 0.35
const FITS = 0.98

interface Block {
  readonly passo: number
  readonly first: number
  readonly lines: readonly Line[]
}

function blocksOf(lines: readonly Line[], from: number, to: number): readonly Block[] {
  return lines.slice(from, to).reduce<readonly Block[]>((blocks, line, position) => {
    const last = blocks.at(-1)
    if (last?.passo === line.passo) return [...blocks.slice(0, -1), { ...last, lines: [...last.lines, line] }]
    return [...blocks, { passo: line.passo, first: from + position, lines: [line] }]
  }, [])
}

function LineText({ texto }: { readonly texto: string }) {
  const [before, name] = splitHolyName(texto)
  return (
    <>
      {before}
      {name && <span className="holy-name">{name}</span>}
    </>
  )
}

const prefersStillness = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

function restingPlace(column: HTMLElement, line: HTMLElement): number {
  const block = line.parentElement
  const room = column.clientHeight * FITS
  if (block && block.offsetHeight <= room) return block.offsetTop
  const half = [...(block?.children ?? [])].filter((other): other is HTMLElement => other instanceof HTMLElement && other.dataset.parte === line.dataset.parte)
  const [first, last] = [half[0], half.at(-1)]
  const isHalf = first && last && half.length < (block?.childElementCount ?? 0)
  if (isHalf && last.offsetTop + last.offsetHeight - first.offsetTop <= room) return first.offsetTop
  return line.offsetTop - column.clientHeight * ANCHOR
}

interface BlockProps {
  readonly block: Block
  readonly current: number
  readonly onPick: (line: number) => void
}

const ReadingBlock = memo(function ReadingBlock({ block: { first, lines }, current, onPick }: BlockProps) {
  return (
    <div className="rosary-block">
      {lines.map(({ texto, tipo, parte }, position) => {
        const index = first + position
        const state = index === current ? ' is-now' : index < current ? ' is-past' : ''
        const answer = parte === 'responde' ? ' is-answer' : ''
        return (
          <p key={index} data-line={index} data-parte={parte} className={`rosary-line is-${tipo}${state}${answer}`} onClick={() => onPick(index)}>
            <LineText texto={texto} />
          </p>
        )
      })}
    </div>
  )
})

interface Props {
  readonly lines: readonly Line[]
  readonly from: number
  readonly to: number
  readonly current: number
  readonly onPick: (line: number) => void
}

export function ReadingText({ lines, from, to, current, onPick }: Props) {
  const column = useRef<HTMLDivElement>(null)
  const touchedAt = useRef(0)
  const wasAt = useRef(from)
  const blocks = useMemo(() => blocksOf(lines, from, to), [lines, from, to])
  const free = () => {
    touchedAt.current = Date.now()
  }

  useEffect(() => {
    const line = column.current?.querySelector<HTMLElement>(`[data-line="${current}"]`)
    if (!column.current || !line || Date.now() - touchedAt.current < FREE_MS) return
    const isNew = wasAt.current !== from
    wasAt.current = from
    column.current.scrollTo({ top: restingPlace(column.current, line), behavior: isNew || prefersStillness() ? 'instant' : 'smooth' })
  }, [current, from])

  return (
    <div className="rosary-window">
      <div ref={column} className="rosary-column" onWheel={free} onTouchMove={free}>
        <div key={from} className="rosary-part">
          {blocks.map((block) => {
            const last = block.first + block.lines.length
            const mark = current < block.first ? block.first - 1 : Math.min(current, last)
            return <ReadingBlock key={block.passo} block={block} current={mark} onPick={onPick} />
          })}
        </div>
      </div>
    </div>
  )
}
