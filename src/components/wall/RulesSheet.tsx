import { useApp } from '../../app/context'
import { WALL_RULES } from '../../wall/texts'
import { Sheet } from '../ui/Sheet'

interface Props {
  readonly onAccept: () => void
  readonly onClose: () => void
}

export function RulesSheet({ onAccept, onClose }: Props) {
  const { open } = useApp()
  const readTerms = () => {
    onClose()
    open({ kind: 'termos' })
  }
  return (
    <Sheet title="Antes do primeiro pedido" onClose={onClose}>
      <ul className="wall-rules">
        {WALL_RULES.map((rule) => (
          <li key={rule}>{rule}</li>
        ))}
      </ul>
      <button type="button" className="button primary big wide" onClick={onAccept}>
        Combinado
      </button>
      <button type="button" className="button secondary wide" onClick={readTerms}>
        Ler todas as regras
      </button>
    </Sheet>
  )
}
