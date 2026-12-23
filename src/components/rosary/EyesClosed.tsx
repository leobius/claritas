import { useFocusOnOpen } from '../../app/useFocusOnOpen'
import { SoundButton } from '../ui/SoundButton'
import { useImmersive } from '../immersive/useImmersive'
import type { DecadeBeads } from './rosaryView'

interface Props {
  readonly title: string
  readonly detail: string
  readonly beads?: DecadeBeads
  readonly onNext: () => void
  readonly onLeave: () => void
}

export function EyesClosed({ title, detail, beads, onNext, onLeave }: Props) {
  useImmersive()
  const touch = useFocusOnOpen<HTMLButtonElement>()
  return (
    <section className="eyes-closed" aria-label="Terço de olhos fechados">
      <p className="only-heard" role="status">
        {title}. {detail}
      </p>
      <button ref={touch} type="button" className="eyes-closed-touch" aria-label="Próxima oração" onClick={onNext}>
        <span className="eyes-closed-bead" key={title} aria-hidden="true" />
        <strong aria-hidden="true">{title}</strong>
        <span aria-hidden="true">{detail}</span>
        {!beads && <small aria-hidden="true">Toque em qualquer lugar a cada oração. O toque fica mais forte quando a dezena termina.</small>}
      </button>
      <div className="eyes-closed-actions">
        <button type="button" className="button secondary" onClick={onLeave}>
          Voltar às palavras
        </button>
        <SoundButton />
      </div>
    </section>
  )
}
