import { memo, useCallback, useMemo, useRef, useState, type MouseEvent } from 'react'
import { useApp } from '../../app/context'
import { useArrival } from '../../app/useArrival'
import { useLoaded } from '../../app/useLoaded'
import { usePlaceInView } from '../../app/usePlaceInView'
import { placeId, type BiblePlace } from '../../bible/books'
import { BIBLE_NOTES } from '../../bible/notes'
import type { BibleVerse } from '../../bible/text'
import { holdsVerse, numbersIn, passageId, passageTitle } from '../../bible/verses'
import { loadCitations, paragraphsCiting, type Citations } from '../../catechism/citations'
import { moveBibleStop } from '../../storage/bibleStop'
import { CitingSheet } from '../reading/CitingSheet'
import { PickBar } from '../reading/PickBar'
import { Icon } from '../ui/Icon'

const LONGEST_NUMBER = 3

const isSelecting = () => window.getSelection()?.isCollapsed === false

interface VerseProps {
  readonly verse: BibleVerse
  readonly isWanted: boolean
  readonly isPicked: boolean
  readonly isCited: boolean
  readonly onPick: (label: string) => void
}

const Verse = memo(function Verse({ verse: { label, text }, isWanted, isPicked, isCited, onPick }: VerseProps) {
  const pick = (event: MouseEvent) => {
    if (isSelecting()) return
    event.stopPropagation()
    onPick(label)
  }
  return (
    <p className="gospel-verse" data-place={label} data-wide={label.length > LONGEST_NUMBER || undefined} data-wanted={isWanted || undefined} data-picked={isPicked || undefined} onClick={pick}>
      <button type="button" className="gospel-number" data-cited={isCited || undefined} aria-pressed={isPicked} aria-label={`Versículo ${label}`} onClick={pick}>
        {label}
      </button>{' '}
      {text}
    </p>
  )
})

interface PickedProps {
  readonly place: BiblePlace
  readonly picked: readonly BibleVerse[]
  readonly citations: Citations | undefined
  readonly onClose: () => void
}

function Picked({ place, picked, citations, onClose }: PickedProps) {
  const [isReading, setIsReading] = useState(false)
  const passage = { place, verses: picked.flatMap(({ label }) => numbersIn(label)) }
  const title = passageTitle(passage)
  const citing = citations ? paragraphsCiting(citations, placeId(place), passage.verses) : []
  return (
    <>
      <PickBar title={title} text={picked.map(({ text }) => text).join(' ')} credit={BIBLE_NOTES.credit} type="passagem" id={passageId(passage)} onClose={onClose}>
        {citing.length > 0 && (
          <button type="button" onClick={() => setIsReading(true)}>
            <Icon name="missario" />
            No Catecismo
          </button>
        )}
      </PickBar>
      {isReading && <CitingSheet title={title} numbers={citing} onClose={() => setIsReading(false)} />}
    </>
  )
}

interface Props {
  readonly place: BiblePlace
  readonly verses: readonly BibleVerse[]
  readonly wanted: number | undefined
}

export function ChapterVerses({ place, verses, wanted }: Props) {
  const { updateBibleStop } = useApp()
  const root = useRef<HTMLDivElement>(null)
  const [labels, setLabels] = useState<readonly string[]>([])
  const { value: citations } = useLoaded('tudo', loadCitations)
  const picked = useMemo(() => verses.filter(({ label }) => labels.includes(label)), [verses, labels])
  const cited = useMemo(
    () => new Set(citations && verses.filter(({ label }) => paragraphsCiting(citations, placeId(place), numbersIn(label)).length > 0).map(({ label }) => label)),
    [citations, verses, place],
  )
  const stopAt = (verse: number | undefined) => updateBibleStop((stop) => moveBibleStop(stop, { ...place, verse }))
  usePlaceInView(root, (label) => stopAt(numbersIn(label)[0]))
  useArrival(() => {
    stopAt(wanted)
    if (wanted && wanted > 1) root.current?.querySelector('[data-wanted]')?.scrollIntoView({ block: 'start', behavior: 'instant' })
  })
  const toggle = useCallback((label: string) => setLabels((before) => (before.includes(label) ? before.filter((item) => item !== label) : [...before, label])), [])
  return (
    <div ref={root} className="gospel-text">
      <div className="gospel-group">
        {verses.map((verse) => (
          <Verse key={verse.label} verse={verse} isWanted={holdsVerse(verse.label, wanted)} isPicked={labels.includes(verse.label)} isCited={cited.has(verse.label)} onPick={toggle} />
        ))}
      </div>
      {picked.length > 0 && <Picked place={place} picked={picked} citations={citations} onClose={() => setLabels([])} />}
    </div>
  )
}
