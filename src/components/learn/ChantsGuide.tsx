import { useMemo } from 'react'
import { useApp } from '../../app/context'
import { CHANTS, GROUPS } from '../../chants/catalog'
import { chantOfDay } from '../../chants/chantOfDay'
import { useChantPlayer } from '../../chants/context'
import { FRISINA } from '../../chants/outside'
import type { Chant } from '../../chants/types'
import { liturgicalDay } from '../../liturgy/calendar'
import { fromIsoKey } from '../../liturgy/dates'
import '../../styles/fold.css'
import { ChantPlayButton } from '../chants/ChantPlayButton'
import { Icon } from '../ui/Icon'

function minutes(seconds: number): string {
  const m = Math.floor(seconds / 60)
  const s = Math.round(seconds % 60)
  return `${m}:${String(s).padStart(2, '0')}`
}

function ChantItem({ chant, group, isToday }: { readonly chant: Chant; readonly group: string; readonly isToday: boolean }) {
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
          {chant.tema !== group && `${chant.tema} · `}
          {minutes(chant.duracao)}
        </small>
      </button>
      <Icon name="avancar" />
    </li>
  )
}

function OutsideSongs() {
  return (
    <section className="chants-outside" aria-labelledby="chants-outside">
      <h2 id="chants-outside">Marco Frisina</h2>
      <p>Padre e compositor italiano, fundou em 1984 o coro da Diocese de Roma. As músicas abrem no YouTube, nas gravações da editora Paoline.</p>
      <ul className="chant-list">
        {FRISINA.map(({ titulo, sentido, url }) => (
          <li key={url} className="chant-item">
            <a className="chant-item-text" href={url} target="_blank" rel="noopener noreferrer">
              <strong lang="it">{titulo}</strong>
              <small>
                {sentido}
                <span className="only-heard">, abre no YouTube</span>
              </small>
            </a>
            <Icon name="avancar" />
          </li>
        ))}
      </ul>
    </section>
  )
}

export function ChantsGuide() {
  const { todayKey } = useApp()
  const today = useMemo(() => chantOfDay(liturgicalDay(fromIsoKey(todayKey)), CHANTS), [todayKey])
  return (
    <article className="panel chants-guide">
      <p className="reading">
        A música da Igreja é oração cantada. O canto gregoriano tem o primeiro lugar, e ao lado dele a Igreja guarda a música para coro. Ouça sem pressa: deixe que a melodia leve o coração a rezar.
      </p>
      <p className="costume-source">
        <span className="source-label">Fonte:</span> Concílio Vaticano II, Sacrosanctum Concilium, n. 116; Instrução Geral do Missal Romano, n. 41.
      </p>
      {GROUPS.map(({ id, titulo }) => (
        <details key={id} className="fold chants-group" open={today?.grupo === id}>
          <summary>{titulo}</summary>
          <ul className="chant-list">
            {CHANTS.filter(({ grupo }) => grupo === id).map((chant) => (
              <ChantItem key={chant.slug} chant={chant} group={titulo} isToday={today?.slug === chant.slug} />
            ))}
          </ul>
        </details>
      ))}
      <OutsideSongs />
    </article>
  )
}
