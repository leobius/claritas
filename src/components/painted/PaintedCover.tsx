import { useState, type ReactNode } from 'react'
import { useApp } from '../../app/context'
import { useFocusOnOpen } from '../../app/useFocusOnOpen'
import { focusOf } from '../../content/artLight'
import type { ArtImage } from '../../content/images'
import { PaintingViewer } from '../home/PaintingViewer'
import { Icon } from '../ui/Icon'
import '../../styles/painted.css'

const HEADROOM = 6

interface Props {
  readonly art: ArtImage
  readonly label: string
  readonly title: string
  readonly hook: string
  readonly tools?: ReactNode
  readonly children?: ReactNode
  readonly isShort?: boolean
}

export function PaintedCover({ art, label, title, hook, tools, children, isShort = false }: Props) {
  const { back } = useApp()
  const heading = useFocusOnOpen<HTMLHeadingElement>()
  const [isViewing, setViewing] = useState(false)
  return (
    <header className={isShort ? 'saint-cover painted-cover is-short' : 'saint-cover painted-cover'}>
      <div className="saint-cover-art">
        <img src={art.arquivo} alt={art.titulo} style={{ objectPosition: focusOf(art, HEADROOM) }} decoding="async" />
      </div>
      <div className="saint-cover-bar">
        <button type="button" className="glass-button" onClick={back} aria-label="Voltar">
          <Icon name="voltar" />
        </button>
        <span className="saint-cover-tools">
          <button type="button" className="glass-button" aria-label="Ver a pintura inteira" onClick={() => setViewing(true)}>
            <Icon name="quadro" />
          </button>
          {tools}
        </span>
      </div>
      <div className="saint-cover-text painted-cover-text">
        <p className="painted-span">{label}</p>
        <h1 ref={heading} tabIndex={-1}>
          {title}
        </h1>
        <p className="painted-hook">{hook}</p>
        {children}
      </div>
      <PaintingViewer art={art} open={isViewing} onClose={() => setViewing(false)} />
    </header>
  )
}
