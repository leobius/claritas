interface Props {
  readonly checked: boolean
  readonly title: string
  readonly detail: string
  readonly onToggle: () => void
}

export function SwitchRow({ checked, title, detail, onToggle }: Props) {
  return (
    <div className="setting-row">
      <button type="button" role="switch" aria-checked={checked} className="switch-row" onClick={onToggle}>
        <span className="switch" aria-hidden="true" />
        <span className="setting-text">
          <strong>{title}</strong>
          <small>{detail}</small>
        </span>
      </button>
    </div>
  )
}
