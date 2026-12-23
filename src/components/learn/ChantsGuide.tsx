import { useMemo } from 'react'
import { useApp } from '../../app/context'
import { CHANTS } from '../../chants/catalog'
import { chantOfDay } from '../../chants/chantOfDay'
import { useChantPlayer } from '../../chants/context'
import type { Chant } from '../../chants/types'
import { liturgicalDay } from '../../liturgy/calendar'
import { fromIsoKey } from '../../liturgy/dates'
import { ChantPlayButton } from '../chants/ChantPlayButton'
import { Icon } from '../ui/Icon'

function minutes(seconds: number): string {
  const m = Math.floor(seconds / 60)
  const s = Math.round(seconds % 60)
  return `${m}:${String(s).padStart(2, '0')}`
}

function ChantItem({ chant, isToday }: { readonly chant: Chant; readonly isToday: boolean }) {
  const { open } = useApp()
  const { current } = useChantPlayer()
  return (
    <li className={current?.slug === chant.slug ? 'chant-item is-current' : 'chant-item'}>
      <ChantPlayButton chant={chant} />
      <button type="button" className="chant-item-text" onClick={() => open({ kind: 'canto', id: chant.slug })}>
        <strong>
          {chant.titulo}
          {isToday && <span className="chant-today">hoje</span>}
        </strong>
        <small>
          {chant.tema} · {minutes(chant.duracao)}
        </small>
      </button>
      <Icon name="avancar" />
    </li>
  )
}

export function ChantsGuide() {
  const { todayKey } = useApp()
  const today = useMemo(() => chantOfDay(liturgicalDay(fromIsoKey(todayKey)), CHANTS), [todayKey])
  return (
    <article className="panel chants-guide">
      <p className="reading">
        O canto gregoriano é o canto próprio da liturgia romana, e a Igreja pede que, em igualdade de condições, ele tenha o primeiro lugar nas celebrações. São melodias simples, em latim, cantadas a uma só voz,
        que servem às palavras da Escritura e da oração. Ouça sem pressa: deixe que a melodia leve o coração a rezar.
      </p>
      <p className="costume-source">
        <span className="source-label">Fonte:</span> Concílio Vaticano II, Sacrosanctum Concilium, n. 116; Instrução Geral do Missal Romano, n. 41.
      </p>
      <ul className="chant-list">
        {CHANTS.map((chant) => (
          <ChantItem key={chant.slug} chant={chant} isToday={today?.slug === chant.slug} />
        ))}
      </ul>
    </article>
  )
}
