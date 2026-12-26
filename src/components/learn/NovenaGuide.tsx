import { prefersStill } from '../../app/prefersStill'
import { useEffect, useState } from 'react'
import { useApp } from '../../app/context'

const WHAT_IT_IS: readonly string[] = [
  'Novena é uma oração feita durante nove dias seguidos, por uma intenção ou em preparação para uma festa. O modelo está nos Atos dos Apóstolos: entre a Ascensão de Cristo e Pentecostes, os apóstolos perseveravam unânimes em oração, com Maria, a mãe de Jesus (At 1,14). Foram cerca de nove dias de espera, e no fim veio o Espírito Santo.',
  'A novena não é fórmula mágica nem contrato com Deus. É uma forma de perseverar no pedido, como Cristo ensinou na parábola da viúva insistente (Lc 18,1-8), e de preparar o coração para uma festa.',
  'Se esquecer um dia, continue do ponto em que parou; não é preciso começar de novo por escrúpulo.',
]

const DAYS = 9
const STEP_MS = 900
const HOLD_STEPS = 4

function useLitCount(): number {
  const [tick, setTick] = useState(() => (prefersStill() ? DAYS : 0))
  useEffect(() => {
    if (prefersStill()) return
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
  const { selectTab } = useApp()
  const lit = useLitCount()
  return (
    <article className="panel novena-guide">
      <p className="eyebrow">Nove dias de oração</p>
      <h2 className="panel-heading">O que é uma novena</h2>
      <Candles lit={lit} />
      <p className="novena-count" aria-hidden="true">
        {lit === DAYS ? 'Nove dias: a novena se completa na festa' : lit === 0 ? 'Uma vela para cada dia' : `Dia ${lit} de 9`}
      </p>
      {WHAT_IT_IS.map((p) => (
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
      <p className="reading">Escolha uma e toque em "Começar hoje": o app acompanha os dias com você.</p>
      <button type="button" className="button primary" onClick={() => selectTab('oracoes', { parte: 'novenas' })}>
        Ver as novenas
      </button>
    </article>
  )
}
