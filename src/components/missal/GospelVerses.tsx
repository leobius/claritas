import type { GospelVerse } from '../../missal/gospel'

function numberOf({ chapter, verse }: GospelVerse, previous: GospelVerse | undefined): string {
  return previous && previous.chapter !== chapter ? `${chapter},${verse}` : `${verse}`
}

export function GospelVerses({ groups }: { readonly groups: readonly (readonly GospelVerse[])[] }) {
  const all = groups.flat()
  return (
    <div className="gospel-text">
      {groups.map((verses) => (
        <div key={`${verses[0].chapter},${verses[0].verse}`} className="gospel-group">
          {verses.map((verse) => (
            <p key={`${verse.chapter},${verse.verse}`} className="gospel-verse">
              <span className="gospel-number" aria-hidden="true">
                {numberOf(verse, all[all.indexOf(verse) - 1])}
              </span>
              {verse.text}
            </p>
          ))}
        </div>
      ))}
    </div>
  )
}
