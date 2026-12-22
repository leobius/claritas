import { Icon } from '../ui/Icon'

interface Props {
  readonly dateKey: string
  readonly onChange: (key: string) => void
}

export function DateButton({ dateKey, onChange }: Props) {
  return (
    <label className="glass-button date-button">
      <Icon name="calendario" />
      <input
        type="date"
        value={dateKey}
        aria-label="Escolher outra data"
        onChange={(event) => event.target.value && onChange(event.target.value)}
      />
    </label>
  )
}
