import { psalmLines, psalmOpening } from '../../missal/readings/psalm'
import { isWideNumber, verseNumber, type ReadingVerse, type VerseGroup } from '../../missal/readings/text'

const PSALMS = 'Sl'

interface PsalmVerse extends ReadingVerse {
  readonly title: string
}

function Verse({ number, title, text }: { readonly number: string; readonly title: string; readonly text: string }) {
  return (
    <>
      {title && <p className="psalm-title">{title}</p>}
      <p className="gospel-verse" data-wide={isWideNumber(number) || undefined}>
        <span className="gospel-number" aria-hidden="true">
          {number}
        </span>
        {psalmLines(text).map((line, index) => (
          <span key={index} className="psalm-line">
            {line}{' '}
          </span>
        ))}
      </p>
    </>
  )
}

export function PsalmVerses({ book, groups }: { readonly book: string; readonly groups: readonly VerseGroup[] }) {
  const open = (verse: ReadingVerse): PsalmVerse => (book === PSALMS ? { ...verse, ...psalmOpening(verse.text) } : { ...verse, title: '' })
  const opened = groups.map((verses) => verses.map(open))
  const { title } = opened[0][0]
  const strophes = opened.map((verses) => verses.filter(({ text }) => text)).filter((verses) => verses.length > 0)
  const all = strophes.flat()
  return (
    <>
      {title && <p className="psalm-title">{title}</p>}
      <div className="gospel-text psalm-text">
        {strophes.map((verses) => (
          <div key={`${verses[0].chapter},${verses[0].label}`} className="gospel-group">
            {verses.map((verse) => (
              <Verse key={`${verse.chapter},${verse.label}`} number={verseNumber(verse, all[all.indexOf(verse) - 1])} title={verse.title === title ? '' : verse.title} text={verse.text} />
            ))}
          </div>
        ))}
      </div>
    </>
  )
}
