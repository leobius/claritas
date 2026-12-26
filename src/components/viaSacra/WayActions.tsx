import { useApp } from '../../app/context'
import { clipOf } from '../../rosary/clipOf'
import { voicedMinutes } from '../../rosary/voiceMinutes'
import { wayOfTheCross } from '../../viaSacra/way'
import type { useWayStop } from './useWayStop'

export function WayActions({ stop }: { readonly stop: ReturnType<typeof useWayStop> }) {
  const { open, prefs, updateWayStop } = useApp()
  if (stop) {
    const startOver = () => {
      updateWayStop(() => null)
      open({ kind: 'rezar-via-sacra', curta: stop.isShort })
    }
    return (
      <div className="painted-actions">
        <p className="painted-now">{stop.title}</p>
        <button type="button" className="button primary big" onClick={() => open({ kind: 'rezar-via-sacra', curta: stop.isShort })}>
          Continuar de onde parou
        </button>
        <button type="button" className="button secondary" onClick={startOver}>
          Começar de novo
        </button>
      </div>
    )
  }
  const minutes = (isShort: boolean) => voicedMinutes(wayOfTheCross(isShort), prefs.rosaryPace, prefs.rosaryVoice, clipOf)
  return (
    <div className="painted-actions">
      <button type="button" className="button primary big is-double" onClick={() => open({ kind: 'rezar-via-sacra' })}>
        Rezar a Via-Sacra
        <small>cerca de {minutes(false)} minutos</small>
      </button>
      <button type="button" className="button secondary is-double" onClick={() => open({ kind: 'rezar-via-sacra', curta: true })}>
        Forma mais breve
        <small>cerca de {minutes(true)} minutos</small>
      </button>
      <p className="path-note">Na forma mais breve, o Pai-Nosso, a Ave-Maria e o Glória ficam para o fim.</p>
    </div>
  )
}
