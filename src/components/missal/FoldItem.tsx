import type { ReactNode } from 'react'

interface Props {
  readonly title: string
  readonly note?: string
  readonly children: ReactNode
}

export function FoldItem({ title, note, children }: Props) {
  return (
    <details className="accordion-item">
      <summary>
        <span>
          {title}
          {note && <small>{note}</small>}
        </span>
      </summary>
      <div className="fold-body">{children}</div>
    </details>
  )
}
