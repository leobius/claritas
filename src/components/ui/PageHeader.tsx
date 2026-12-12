import type { ReactNode } from 'react'
import { useApp } from '../../app/context'
import { Icon } from './Icon'

interface Props {
  readonly eyebrow?: string
  readonly title: string
  readonly intro?: ReactNode
  readonly action?: ReactNode
  readonly showBack?: boolean
}

export function PageHeader({ eyebrow, title, intro, action, showBack = false }: Props) {
  const { back } = useApp()
  return (
    <header className="page-header">
      {(showBack || action) && (
        <div className="page-header-bar">
          {showBack ? (
            <button type="button" className="icon-button" onClick={back} aria-label="Voltar">
              <Icon name="voltar" />
            </button>
          ) : (
            <span />
          )}
          {action}
        </div>
      )}
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h1 className="page-title">{title}</h1>
      {intro && <p className="page-intro">{intro}</p>}
    </header>
  )
}
