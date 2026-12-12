import { Icon } from './Icon'

interface Props {
  readonly value: string
  readonly onChange: (value: string) => void
  readonly placeholder: string
}

export function SearchField({ value, onChange, placeholder }: Props) {
  return (
    <label className="search-field">
      <Icon name="busca" />
      <input type="search" value={value} placeholder={placeholder} aria-label={placeholder} onChange={(event) => onChange(event.target.value)} />
      {value && (
        <button type="button" className="search-clear" aria-label="Limpar busca" onClick={() => onChange('')}>
          <Icon name="fechar" />
        </button>
      )}
    </label>
  )
}
