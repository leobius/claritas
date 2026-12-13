import { useEffect, useState } from 'react'
import { useApp } from '../../app/context'
import { PRAYERS, PRAYER_GUIDE } from '../../prayers'

const DAYS = 9
const STEP_MS = 900
const HOLD_STEPS = 4

function useLitCount(): number {
  const [tick, setTick] = useState(() => (window.matchMedia('(prefers-reduced-motion: reduce)').matches ? DAYS : 0))
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = window.setInterval(() => setTick((t) => (t + 1) % (DAYS + HOLD_STEPS + 1)), STEP_MS)
    return () => window.clearInterval(id)
  }, [])
  return Math.min(DAYS, tick)
}

function Candles({ lit }: { readonly lit: number }) {
  return (
    <svg className="novena-candles" viewBox="0 0 300 120" aria-hidden="true">
      {Array.from({ length: DAYS }, (_, i) => {
        const x = 18 + i * 33
        const on = i < lit
        return (
          <g key={i} className={on ? 'novena-candle is-lit' : 'novena-candle'}>
            <ellipse className="candle-glow" cx={x} cy={42} rx={13} ry={16} />
            <path className="candle-flame" d={`M${x} 32 C${x - 5} 42 ${x - 4} 50 ${x} 51 C${x + 4} 50 ${x + 5} 42 ${x} 32 Z`} />
            <rect className="candle-wax" x={x - 6} y={54} width={12} height={40} rx={2} />
            <text className="candle-day" x={x} y={112} textAnchor="middle">
              {i + 1}
            </text>
          </g>
        )
      })}
    </svg>
  )
}

export function NovenaGuide() {
  const { open } = useApp()
  const lit = useLitCount()
  const section = PRAYER_GUIDE.find((s) => s.id === 'o-que-e-novena')
  const novenas = PRAYERS.filter((p) => p.categoria === 'novenas')
  return (
    <article className="panel novena-guide">
      <p className="eyebrow">Nove dias de oração</p>
      <h2 className="panel-heading">O que é uma novena</h2>
      <Candles lit={lit} />
      <p className="novena-count" aria-hidden="true">
        {lit === DAYS ? 'Nove dias: a novena se completa na festa' : lit === 0 ? 'Uma vela para cada dia' : `Dia ${lit} de 9`}
      </p>
      {section?.paragrafos.map((p) => (
        <p key={p} className="reading">
          {p}
        </p>
      ))}
      <h3 className="novena-subtitle">Como fazer</h3>
      <ol className="steps">
        <li>Escolha a novena e a intenção: um pedido, uma graça, ou a preparação para uma festa.</li>
        <li>Reze todos os dias, de preferência no mesmo horário, por nove dias seguidos.</li>
        <li>Se puder, inclua a Missa e a confissão nesses dias, e termine agradecendo, seja qual for a resposta de Deus.</li>
      </ol>
      <h3 className="novena-subtitle">Novenas no app</h3>
      <div className="novena-links">
        {novenas.map((n) => (
          <button key={n.id} type="button" className="button secondary" onClick={() => open({ kind: 'oracao', id: n.id })}>
            {n.titulo}
          </button>
        ))}
      </div>
      <p className="reading soft">Na página de cada novena, toque em "Começar a novena hoje": o app acompanha os nove dias com você.</p>
    </article>
  )
}
