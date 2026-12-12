import { useMemo } from 'react'
import { useApp } from '../../app/context'
import { CHANTS } from '../../chants/catalog'
import { chantOfDay } from '../../chants/chantOfDay'
import { useChantPlayer } from '../../chants/context'
import { liturgicalDay } from '../../liturgy/calendar'
import { fromIsoKey } from '../../liturgy/dates'

function minutes(seconds: number): string {
  const m = Math.floor(seconds / 60)
  const s = Math.round(seconds % 60)
  return `${m}:${String(s).padStart(2, '0')}`
}

export function ChantsGuide() {
  const { todayKey } = useApp()
  const { current, playing, play, toggle } = useChantPlayer()
  const today = useMemo(() => chantOfDay(liturgicalDay(fromIsoKey(todayKey)), CHANTS), [todayKey])
  return (
    <article className="panel chants-guide">
      <p className="eyebrow">A voz da Igreja</p>
      <h2 className="panel-heading">Canto gregoriano</h2>
      <p className="reading">
        O canto gregoriano é o canto próprio da liturgia romana, e a Igreja pede que, em igualdade de condições, ele tenha o primeiro lugar nas celebrações. São melodias simples, em latim, cantadas a uma só voz,
        que servem às palavras da Escritura e da oração. Ouça sem pressa: deixe que a melodia leve o coração a rezar.
      </p>
      <p className="costume-source">
        <span className="source-label">Fonte:</span> Concílio Vaticano II, Sacrosanctum Concilium, n. 116; Instrução Geral do Missal Romano, n. 41.
      </p>
      <ul className="chant-list">
        {CHANTS.map((chant) => {
          const isCurrent = current?.slug === chant.slug
          return (
            <li key={chant.slug} className={isCurrent ? 'chant-item is-current' : 'chant-item'}>
              <button type="button" className="chant-play" onClick={() => (isCurrent ? toggle() : play(chant))} aria-label={`${isCurrent && playing ? 'Pausar' : 'Ouvir'} ${chant.titulo}`}>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  {isCurrent && playing ? <path d="M8 5h3v14H8zM13 5h3v14h-3z" /> : <path d="M8 5l11 7-11 7z" />}
                </svg>
              </button>
              <div className="chant-item-text">
                <strong>
                  {chant.titulo}
                  {today?.slug === chant.slug && <span className="chant-today">hoje</span>}
                </strong>
                <small>
                  {chant.tema} · {minutes(chant.duracao)}
                </small>
                <p>{chant.sobre}</p>
                <small className="chant-credit">
                  {chant.interprete} · {chant.licenca} ·{' '}
                  <a className="source-link" href={chant.fonte} target="_blank" rel="noopener noreferrer">
                    fonte
                  </a>
                </small>
              </div>
            </li>
          )
        })}
      </ul>
    </article>
  )
}
