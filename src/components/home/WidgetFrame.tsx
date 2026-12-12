import type { ReactNode } from 'react'

interface Props {
  readonly title: string
  readonly meta?: ReactNode
  readonly children?: ReactNode
  readonly footer?: ReactNode
  readonly className?: string
}

export function WidgetFrame({ title, meta, children, footer, className }: Props) {
  return (
    <article className={['card', className].filter(Boolean).join(' ')}>
      <header className="card-head">
        <h3>{title}</h3>
        {meta}
      </header>
      <div className="card-body-area">{children}</div>
      {footer && <div className="card-foot">{footer}</div>}
    </article>
  )
}

export function RowLink({ title, detail, onClick }: { readonly title: string; readonly detail?: string; readonly onClick: () => void }) {
  return (
    <button type="button" className="row-link" onClick={onClick}>
      <span>
        <strong>{title}</strong>
        {detail && <small>{detail}</small>}
      </span>
      <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M9 5l7 7-7 7" fill="none" />
      </svg>
    </button>
  )
}
