import { useEffect, useRef, useState } from 'react'
import { Icon } from '../ui/Icon'

interface Way {
  readonly label: string
  readonly onOpen: () => void
}

interface Props {
  readonly title: string
  readonly detail?: string
  readonly list: Way
  readonly next: Way | undefined
}

export function ReadingBar({ title, detail, list, next }: Props) {
  const mark = useRef<HTMLDivElement>(null)
  const [isPast, setIsPast] = useState(false)
  useEffect(() => {
    if (!mark.current) return
    const observer = new IntersectionObserver(([entry]) => setIsPast(!entry.isIntersecting && entry.boundingClientRect.top < 0))
    observer.observe(mark.current)
    return () => observer.disconnect()
  }, [])
  return (
    <>
      <div ref={mark} className="reading-mark" />
      <nav className="reading-bar" data-shown={isPast || undefined} aria-label="Leitura">
        <button type="button" className="reading-bar-list" aria-label={`${title}. ${list.label}`} onClick={list.onOpen}>
          <span>
            <strong>{title}</strong>
            {detail && <small>{detail}</small>}
          </span>
          <Icon name="baixo" />
        </button>
        {next && (
          <button type="button" className="reading-bar-next" aria-label={`Ir para ${next.label}`} onClick={next.onOpen}>
            <Icon name="avancar" />
          </button>
        )}
      </nav>
    </>
  )
}
