import type { ReactNode } from 'react'
import { focusOf } from '../../content/artLight'
import type { ArtImage } from '../../content/images'
import '../../styles/painted.css'

interface Props {
  readonly art?: ArtImage
  readonly label: string
  readonly title: string
  readonly children: ReactNode
}

export function PaintedStep({ art, label, title, children }: Props) {
  return (
    <li>
      <details className="painted-step">
        <summary>
          {art && <img src={art.arquivo} alt="" loading="lazy" decoding="async" style={{ objectPosition: focusOf(art) }} />}
          <span>
            <small>{label}</small>
            <strong>{title}</strong>
          </span>
        </summary>
        <div className="painted-step-body">{children}</div>
      </details>
    </li>
  )
}
