import type { ReactNode } from 'react'
import { Icon } from '../ui/Icon'

interface Props {
  readonly media: ReactNode
  readonly label: string
  readonly title: string
  readonly onClick: () => void
  readonly end?: ReactNode
}

export function HomeRow({ media, label, title, onClick, end = <Icon name="avancar" /> }: Props) {
  return (
    <button type="button" className="home-row" onClick={onClick}>
      <span className="home-row-media">{media}</span>
      <span className="home-row-text">
        <small>{label}</small>
        <strong>{title}</strong>
      </span>
      {end}
    </button>
  )
}
