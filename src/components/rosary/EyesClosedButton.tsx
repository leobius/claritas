import { useApp } from '../../app/context'
import { canFeelTouch } from '../../app/presence'
import type { Page } from '../../navigation/routes'

export function EyesClosedButton({ page }: { readonly page: Page }) {
  const { open } = useApp()
  if (!canFeelTouch()) return null
  return (
    <button type="button" className="button secondary" onClick={() => open(page)}>
      Rezar de olhos fechados
    </button>
  )
}
