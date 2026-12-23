import type { ReactNode } from 'react'
import { useApp } from '../../app/context'
import { useFocusOnOpen } from '../../app/useFocusOnOpen'
import { Icon } from './Icon'
import { MenuButton } from './MenuButton'

interface Props {
  readonly eyebrow?: string
  readonly title: string
  readonly intro?: ReactNode
  readonly action?: ReactNode
  readonly showBack?: boolean
}

export function PageHeader({ eyebrow, title, intro, action, showBack = false }: Props) {
  const { back } = useApp()
  const heading = useFocusOnOpen<HTMLHeadingElement>(showBack)
  if (!showBack) {
    return (
      <header className="tab-header">
        <MenuButton />
        <h1>{title}</h1>
        {action}
      </header>
    )
  }
  return (
    <header className="page-header">
      <div className="page-header-bar">
        <button type="button" className="glass-button" onClick={back} aria-label="Voltar">
          <Icon name="voltar" />
        </button>
        {action}
      </div>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h1 ref={heading} tabIndex={-1} className="page-title">{title}</h1>
      {intro && <p className="page-intro">{intro}</p>}
    </header>
  )
}
