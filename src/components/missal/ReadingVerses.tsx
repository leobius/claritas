import { isWideNumber, verseNumber, type VerseGroup } from '../../missal/readings/text'

export function ReadingVerses({ groups }: { readonly groups: readonly VerseGroup[] }) {
  const all = groups.flat()
  return (
    <div className="gospel-text">
      {groups.map((verses) => (
        <div key={`${verses[0].chapter},${verses[0].label}`} className="gospel-group">
          {verses.map((verse) => {
            const number = verseNumber(verse, all[all.indexOf(verse) - 1])
            return (
              <p key={`${verse.chapter},${verse.label}`} className="gospel-verse" data-wide={isWideNumber(number) || undefined}>
                <span className="gospel-number" aria-hidden="true">
                  {number}
                </span>
                {verse.text}
              </p>
            )
          })}
        </div>
      ))}
    </div>
  )
}
