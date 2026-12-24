import { useEffect, useRef } from 'react'
import { SILENT_NIGHT, SILENT_NIGHT_LINES } from '../../chants/carols'
import { useSongLine } from '../../chants/useSongLine'
import { NOITE_FELIZ } from '../../specials/natal/textos'
import { SongButton } from './SongButton'

const FIRST_LINES = NOITE_FELIZ.map((_, verse) => NOITE_FELIZ.slice(0, verse).flat().length)

function SongLine({ text, isNow }: { readonly text: string; readonly isNow: boolean }) {
  const place = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    if (isNow) place.current?.scrollIntoView({ block: 'center', behavior: 'smooth' })
  }, [isNow])
  return (
    <span ref={place} className={isNow ? 'song-line is-now' : 'song-line'}>
      {text}
    </span>
  )
}

export function SingAlong() {
  const now = useSongLine(SILENT_NIGHT.slug, SILENT_NIGHT_LINES)
  return (
    <div className={now >= 0 ? 'sing-along is-singing' : 'sing-along'}>
      <SongButton song={SILENT_NIGHT} label="Tocar para cantar junto" />
      {NOITE_FELIZ.map((verse, index) => (
        <p key={verse[1]} className="reading">
          {verse.map((text, line) => (
            <SongLine key={`${line}-${text}`} text={text} isNow={now === FIRST_LINES[index] + line} />
          ))}
        </p>
      ))}
    </div>
  )
}
