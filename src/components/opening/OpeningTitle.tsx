import type { ReactNode } from 'react'
import { useFocusOnOpen } from '../../app/useFocusOnOpen'

export function OpeningTitle({ children }: { readonly children: ReactNode }) {
  const heading = useFocusOnOpen<HTMLHeadingElement>()
  return (
    <h1 ref={heading} tabIndex={-1} className="opening-title">
      {children}
    </h1>
  )
}
