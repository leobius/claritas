interface Props {
  readonly title: string
  readonly line: string
  readonly onClick: () => void
  readonly isCurrent?: boolean
}

export function ReadingRow({ title, line, onClick, isCurrent = false }: Props) {
  return (
    <li>
      <button type="button" className="reading-row" aria-current={isCurrent || undefined} onClick={onClick}>
        <strong>{title}</strong>
        <small>{line}</small>
      </button>
    </li>
  )
}
