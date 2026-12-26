import { HelpButtons } from '../help/HelpButtons'
import { Sheet } from '../ui/Sheet'

interface Props {
  readonly onPublish: () => void
  readonly onClose: () => void
}

export function HelpSheet({ onPublish, onClose }: Props) {
  return (
    <Sheet title="Antes de publicar" onClose={onClose}>
      <p className="wall-sheet-text">Se é você, ou alguém perto de você, que está passando por isto, tem gente pronta para escutar agora, de graça.</p>
      <HelpButtons ids={['cvv', 'pode-falar', 'disque-100']} />
      <div className="wall-sheet-foot">
        <button type="button" className="button secondary big wide" onClick={onPublish}>
          Colocar no mural também
        </button>
      </div>
    </Sheet>
  )
}
