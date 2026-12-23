import { useEffect, useMemo, useRef, useState } from 'react'
import { useApp } from '../../app/context'
import { BEADS, rosaryWalk } from '../../content/learn/rosaryWalk'
import { fromIsoKey } from '../../liturgy/dates'
import { ROSARY_MYSTERIES, mysteriesForWeekday, prayerById } from '../../prayers'
import type { RosaryMysterySet } from '../../prayers/types'
import { PrayerText } from '../prayers/PrayerText'
import { ChipRow } from '../ui/ChipRow'

const LOOP_PATH = BEADS.filter((b) => b.id >= 6)
  .map((b, i) => `${i === 0 ? 'M' : 'L'} ${b.x.toFixed(1)} ${b.y.toFixed(1)}`)
  .join(' ')

function RosaryDrawing({ current, done, mini = false }: { readonly current: number; readonly done: ReadonlySet<number>; readonly mini?: boolean }) {
  const bead = BEADS[current]
  return (
    <svg className={mini ? 'rosary-drawing is-mini' : 'rosary-drawing'} viewBox="0 0 300 420" aria-hidden="true">
      <path className="rosary-chain" d={`${LOOP_PATH} Z`} />
      <line className="rosary-chain" x1={150} y1={268} x2={150} y2={385} />
      <circle className="rosary-glow" r={18} style={{ transform: `translate(${bead.x}px, ${bead.y}px)` }} />
      {BEADS.map((b) => {
        const state = b.id === current ? ' is-current' : done.has(b.id) ? ' is-done' : ''
        if (b.kind === 'cruz') {
          return (
            <g key={b.id} className={`rosary-cross${state}`} transform={`translate(${b.x} ${b.y})`}>
              <rect x={-3} y={-15} width={6} height={32} rx={1.5} />
              <rect x={-11} y={-7} width={22} height={6} rx={1.5} />
            </g>
          )
        }
        if (b.kind === 'medalha') return <ellipse key={b.id} className={`rosary-medal${state}`} cx={b.x} cy={b.y} rx={9} ry={11} />
        if (b.kind === 'corrente') return <circle key={b.id} className={`rosary-link${state}`} cx={b.x} cy={b.y} r={2.5} />
        return <circle key={b.id} className={`rosary-bead bead-${b.kind}${state}`} cx={b.x} cy={b.y} r={b.kind === 'grande' ? 7 : 4.6} />
      })}
    </svg>
  )
}

export function RosaryGuide() {
  const { todayKey } = useApp()
  const todaySet = mysteriesForWeekday(fromIsoKey(todayKey).getUTCDay()) ?? ROSARY_MYSTERIES[0]
  const [set, setSet] = useState<RosaryMysterySet>(todaySet)
  const [index, setIndex] = useState(0)
  const walk = useMemo(() => rosaryWalk(set), [set])
  const step = walk[index]
  const done = useMemo(() => new Set(walk.slice(0, index).map((s) => s.bead)), [walk, index])
  const prayer = step.prayerId ? prayerById(step.prayerId) : undefined
  const mystery = step.misterio === undefined ? undefined : set.misterios[step.misterio]
  const choose = (next: RosaryMysterySet) => {
    setSet(next)
    setIndex(0)
  }
  const stepRef = useRef<HTMLDivElement>(null)
  const firstRender = useRef(true)
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false
      return
    }
    const el = stepRef.current
    if (el && el.getBoundingClientRect().top < 0) el.scrollIntoView({ block: 'start', behavior: 'smooth' })
  }, [index])
  return (
    <article className="panel rosary-guide">
      <p className="eyebrow">O terço, conta por conta</p>
      <h2 className="panel-heading">Reze comigo</h2>
      <p className="reading">
        Se tiver um terço, reze com ele nas mãos e use a tela só como guia. Hoje a Igreja sugere os {todaySet.nome.toLowerCase()}.
      </p>
      <ChipRow label="Mistérios" selected={set.id}>
        {ROSARY_MYSTERIES.map((m) => (
          <button key={m.id} type="button" aria-pressed={m.id === set.id} className="gesture-chip" onClick={() => choose(m)}>
            {m.nome.replace('Mistérios ', '')}
            {m.id === todaySet.id ? ' · hoje' : ''}
          </button>
        ))}
      </ChipRow>
      <div ref={stepRef} className="rosary-step" aria-live="polite">
        <p className="mass-guide-meta">
          <span>
            Passo {index + 1} de {walk.length}
          </span>
          {step.misterio !== undefined && <span>{step.misterio + 1}ª dezena</span>}
        </p>
        <h3>{step.titulo}</h3>
        <p className="season-when">{step.detalhe}</p>
      </div>
      {!prayer && mystery && (
        <section className="season-detail color-roxo">
          <h3>{mystery.titulo}</h3>
          <p className="reading">{mystery.meditacao}</p>
          <p className="costume-source">
            <span className="source-label">Leia:</span> {mystery.referencia}
          </p>
        </section>
      )}
      {prayer && <PrayerText prayer={prayer} />}
      <div className="rosary-dock">
        <div className="rosary-dock-info">
          <RosaryDrawing current={step.bead} done={done} mini />
          <div className="rosary-dock-text">
            <small>
              {index + 1} de {walk.length}
              {step.misterio !== undefined ? ` · ${step.misterio + 1}ª dezena` : ''}
            </small>
            <strong>{step.titulo}</strong>
          </div>
        </div>
        <div className="rosary-dock-buttons">
          <button type="button" className="button secondary" onClick={() => setIndex(Math.max(0, index - 1))} disabled={index === 0}>
            Anterior
          </button>
          {index < walk.length - 1 ? (
            <button type="button" className="button primary" onClick={() => setIndex(index + 1)}>
              Próxima
            </button>
          ) : (
            <button type="button" className="button primary" onClick={() => setIndex(0)}>
              Recomeçar
            </button>
          )}
        </div>
      </div>
    </article>
  )
}
