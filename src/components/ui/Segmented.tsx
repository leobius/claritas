import { useSelectedInView } from '../../app/useSelectedInView'

interface Props<T extends string> {
  readonly label: string
  readonly options: readonly { readonly id: T; readonly label: string }[]
  readonly value: T
  readonly onChange: (value: T) => void
  readonly isTight?: boolean
}

export function Segmented<T extends string>({ label, options, value, onChange, isTight = false }: Props<T>) {
  const row = useSelectedInView<HTMLDivElement>(value)
  return (
    <div ref={row} className={isTight ? 'segmented is-tight' : 'segmented'} role="group" aria-label={label}>
      {options.map((option) => (
        <button
          key={option.id}
          type="button"
          aria-pressed={option.id === value}
          className={option.id === value ? 'segment is-active' : 'segment'}
          onClick={() => onChange(option.id)}
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}
