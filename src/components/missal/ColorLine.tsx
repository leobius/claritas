import { COLOR_NAME } from '../../liturgy/labels'
import type { LiturgicalColor } from '../../liturgy/types'

export function ColorLine({ color, details = [] }: { readonly color: LiturgicalColor; readonly details?: readonly string[] }) {
  return (
    <p className="color-line">
      <span className={`color-dot color-${color}`} aria-hidden="true" />
      <span>{[`Cor ${COLOR_NAME[color]}`, ...details].join(' · ')}</span>
    </p>
  )
}
