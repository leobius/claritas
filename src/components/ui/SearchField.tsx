import { useEffect, useRef } from 'react'
import { Icon } from './Icon'

interface Props {
  readonly value: string
  readonly onChange: (value: string) => void
  readonly placeholder: string
  readonly focusOnOpen?: boolean
}

export function SearchField({ value, onChange, placeholder, focusOnOpen = false }: Props) {
  const input = useRef<HTMLInputElement>(null)
  useEffect(() => {
    if (focusOnOpen) input.current?.focus()
  }, [focusOnOpen])
  return (
    <label className="search-field">
      <Icon name="busca" />
      <input ref={input} type="search" enterKeyHint="search" value={value} placeholder={placeholder} aria-label={placeholder} onChange={(event) => onChange(event.target.value)} />
      {value && (
        <button type="button" className="search-clear" aria-label="Limpar busca" onClick={() => onChange('')}>
          <Icon name="fechar" />
        </button>
      )}
    </label>
  )
}
