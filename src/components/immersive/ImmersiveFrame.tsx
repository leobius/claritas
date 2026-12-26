import { useEffect, type CSSProperties, type ReactNode } from 'react'
import { useFocusOnOpen } from '../../app/useFocusOnOpen'
import { Icon } from '../ui/Icon'
import { SoundButton } from '../ui/SoundButton'
import { useImmersive } from './useImmersive'

export interface FrameAction {
  readonly label: string
  readonly onClick: () => void
}

interface Props {
  readonly label: string
  readonly index: number
  readonly total: number
  readonly art: ReactNode
  readonly light?: CSSProperties
  readonly compactArt?: boolean
  /** O que o toque na cena faz. Com null, a cena não vira a página. */
  readonly onArt?: (() => void) | null
  readonly hasSound?: boolean
  readonly progress?: ReactNode
  readonly tool?: ReactNode
  readonly children: ReactNode
  readonly next: FrameAction
  readonly extra?: ReactNode
  readonly onBack?: () => void
  readonly onClose: () => void
}

function Progress({ index, total }: { readonly index: number; readonly total: number }) {
  return (
    <div className="immersive-progress" role="img" aria-label={`Parte ${index + 1} de ${total}`}>
      {Array.from({ length: total }, (_, part) => (
        <span key={part} className={part <= index ? 'is-past' : undefined} />
      ))}
    </div>
  )
}

export function ImmersiveFrame({ label, index, total, art, light, compactArt = false, onArt, hasSound = false, progress, tool, children, next, extra, onBack, onClose }: Props) {
  useImmersive()
  const text = useFocusOnOpen<HTMLDivElement>()
  useEffect(() => {
    text.current?.scrollTo({ top: 0, behavior: 'instant' })
  }, [text, index])
  return (
    <section className={compactArt ? 'immersive is-compact' : 'immersive'} aria-label={label} style={light}>
      <h1 className="only-heard">{label}</h1>
      <div className="immersive-art" aria-hidden="true">
        {art}
        {onArt && <span className="immersive-tap is-wide" onClick={onArt} />}
        {onArt === undefined && onBack && <span className="immersive-tap is-back" onClick={onBack} />}
        {onArt === undefined && <span className={onBack ? 'immersive-tap is-next' : 'immersive-tap is-next is-wide'} onClick={next.onClick} />}
      </div>
      <header className="immersive-bar">
        {progress ?? <Progress index={index} total={total} />}
        {hasSound && <SoundButton />}
        {tool}
        <button type="button" className="glass-button" aria-label="Fechar" onClick={onClose}>
          <Icon name="fechar" />
        </button>
      </header>
      <div ref={text} tabIndex={-1} className="immersive-text" aria-live="polite">
        <div key={index} className="immersive-step">
          {children}
        </div>
      </div>
      <footer className="immersive-actions">
        {extra}
        <div className="immersive-row">
          {onBack && (
            <button type="button" className="icon-button" aria-label="Voltar" onClick={onBack}>
              <Icon name="voltar" />
            </button>
          )}
          <button type="button" className="button primary big" onClick={next.onClick}>
            {next.label}
          </button>
        </div>
      </footer>
    </section>
  )
}
