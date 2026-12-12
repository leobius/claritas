import { CHANTS } from '../../chants/catalog'
import { chantOfDay } from '../../chants/chantOfDay'
import { useChantPlayer } from '../../chants/context'
import type { LiturgicalDay } from '../../liturgy/types'
import { WidgetFrame } from './WidgetFrame'

export function ChantOfDayWidget({ day }: { readonly day: LiturgicalDay }) {
  const { current, playing, play, toggle } = useChantPlayer()
  const chant = chantOfDay(day, CHANTS)
  if (!chant) return null
  const isCurrent = current?.slug === chant.slug
  return (
    <WidgetFrame title="Canto do dia" className="chant-widget">
      <p className="chant-title">{chant.titulo}</p>
      <p className="chant-theme">{chant.tema}</p>
      <p className="chant-about">{chant.sobre}</p>
      <button type="button" className="button primary" onClick={() => (isCurrent ? toggle() : play(chant))}>
        {isCurrent && playing ? 'Pausar' : 'Ouvir'}
      </button>
      <p className="chant-hint">Continua tocando enquanto você usa o app.</p>
    </WidgetFrame>
  )
}
