import type { ReactNode } from 'react'
import { useSelectedInView } from '../../app/useSelectedInView'

interface Props {
  readonly label: string
  readonly selected: string | number
  readonly children: ReactNode
}

export function ChipRow({ label, selected, children }: Props) {
  const row = useSelectedInView<HTMLDivElement>(selected)
  return (
    <div ref={row} className="gesture-picker" role="group" aria-label={label}>
      {children}
    </div>
  )
}
