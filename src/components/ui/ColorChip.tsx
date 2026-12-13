import { COLOR_NAME } from '../../liturgy/labels'
import type { LiturgicalColor } from '../../liturgy/types'

export function ColorChip({ color }: { readonly color: LiturgicalColor }) {
  return (
    <span className={`chip color-${color}`}>
      <span className="color-dot" aria-hidden="true" />
      Cor {COLOR_NAME[color]}
    </span>
  )
}
