import { Icon, type IconName } from './Icon'

export interface Tile<T extends string> {
  readonly id: T
  readonly label: string
  readonly icon: IconName
}

interface Props<T extends string> {
  readonly label: string
  readonly tiles: readonly Tile<T>[]
  readonly value: T | null
  readonly onChange: (value: T) => void
  readonly className?: string
}

export function TileGrid<T extends string>({ label, tiles, value, onChange, className }: Props<T>) {
  return (
    <div className={['tile-grid', className].filter(Boolean).join(' ')} role="group" aria-label={label}>
      {tiles.map((tile) => (
        <button key={tile.id} type="button" className={tile.id === value ? 'tile is-active' : 'tile'} aria-pressed={value === null ? undefined : tile.id === value} onClick={() => onChange(tile.id)}>
          <span className="tile-icon">
            <Icon name={tile.icon} />
          </span>
          <span className="tile-label">{tile.label}</span>
        </button>
      ))}
    </div>
  )
}
