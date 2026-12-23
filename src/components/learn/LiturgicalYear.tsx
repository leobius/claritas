import { Suspense, useMemo, useState } from 'react'
import { LazyAnimationPlayer, type AnimationEntry } from '../../animations/registry'
import { colorPlan } from '../../ambience/plans'
import { useApp } from '../../app/context'
import { liturgicalDay } from '../../liturgy/calendar'
import { COLORS, COLORS_SOURCE, YEAR_PARTS, liturgicalYearMap, type YearPartId } from '../../content/learn/liturgicalYear'
import { addDays, fromIsoKey } from '../../liturgy/dates'
import { shortDate } from '../../liturgy/labels'
import { MONTH_NAMES } from '../../liturgy/titles'
import { YearWheel } from './YearWheel'
import { SceneTop } from './SceneTop'
import { useChapters } from './useChapters'
import { ChipRow } from '../ui/ChipRow'

const COLORS_ENTRY: AnimationEntry = {
  id: 'cores',
  title: 'As cores litúrgicas',
  description: '',
  label: 'Animação de um sacerdote no altar cuja casula muda de cor: verde, roxo, branco, vermelho, rosa e preto',
  notes: [],
  load: () => import('../../animations/vestmentColorsPose').then((m) => m.vestmentColors),
}

function compactDate(date: Date): string {
  return `${date.getUTCDate()} ${MONTH_NAMES[date.getUTCMonth()].slice(0, 3)}`
}

function Seasons() {
  const { todayKey } = useApp()
  const map = useMemo(() => liturgicalYearMap(fromIsoKey(todayKey)), [todayKey])
  const [selected, setSelected] = useState<YearPartId>(map.current)
  const segment = map.segments.find((s) => s.part.id === selected) ?? map.segments[0]
  const part = segment.part
  const range = `${shortDate(segment.start)} a ${shortDate(addDays(segment.end, -1))}`
  const compact = `${compactDate(segment.start)} a ${compactDate(addDays(segment.end, -1))}`
  return (
    <article className="panel liturgical-year">
      <p className="eyebrow">O ano litúrgico</p>
      <h2 className="panel-heading">Um ano inteiro com Cristo</h2>
      <p className="reading">
        A Igreja vive o ano em tempos, cada um com a sua cor. Ao longo dele celebramos toda a vida de Jesus, do anúncio da sua vinda até Pentecostes, e depois a vida da Igreja que caminha
        com Ele. O ponto marca o dia de hoje.
      </p>
      <YearWheel map={map} selected={selected} onSelect={setSelected} centerTitle={part.nome} centerLine={compact} />
      <ChipRow label="Tempos do ano litúrgico" selected={selected}>
        {YEAR_PARTS.map((p) => (
          <button key={p.id} type="button" aria-pressed={p.id === selected} className={`gesture-chip season-chip color-${p.cor}`} onClick={() => setSelected(p.id)}>
            {p.id === 'comum-1' ? 'Tempo Comum I' : p.id === 'comum-2' ? 'Tempo Comum II' : p.nome}
          </button>
        ))}
      </ChipRow>
      <section className={`season-detail color-${part.cor}`} aria-live="polite">
        <h3>{part.nome}</h3>
        <p className="season-when">
          {part.quando} Neste ano: {range}.
        </p>
        {part.texto.map((paragraph) => (
          <p key={paragraph} className="reading">
            {paragraph}
          </p>
        ))}
        <h4>Na Igreja você vai ver</h4>
        <ul className="season-signs">
          {part.naIgreja.map((sign) => (
            <li key={sign}>{sign}</li>
          ))}
        </ul>
        <p className="season-colors">
          <span className="source-label">Cor:</span> {part.cores}
        </p>
        <div className="season-live">
          <p className="eyebrow">Para viver</p>
          <p>{part.paraViver}</p>
        </div>
        <p className="costume-source">
          <span className="source-label">Fonte:</span> {part.fonte}
        </p>
      </section>
    </article>
  )
}

const ONE_EACH = COLORS.map(() => 1)

function Colors() {
  const { index, seek, go, onLoad, onProgress } = useChapters(COLORS.length)
  const info = COLORS[index]
  const { todayKey } = useApp()
  return (
    <article className="panel scene-panel liturgical-colors">
      <Suspense fallback={<div className="scene" />}>
        <LazyAnimationPlayer
          entry={COLORS_ENTRY}
          seekTo={seek.time}
          seekToken={seek.token}
          onProgress={onProgress}
          onLoad={onLoad}
          onStep={(direction) => go(index + direction)}
          stepLabels={['Cor anterior', 'Próxima cor']}
          top={<SceneTop label="As cores da Igreja" index={index} sizes={ONE_EACH} />}
          heading={<h2 className="scene-title">Por que o padre muda de cor?</h2>}
          som={colorPlan(info.cor, liturgicalDay(fromIsoKey(todayKey)))}
        />
      </Suspense>
      <p className="reading">A cor dos paramentos mostra, com um olhar, o tempo ou a festa que a Igreja está celebrando.</p>
      <ChipRow label="Cores litúrgicas" selected={index}>
        {COLORS.map((c, i) => (
          <button key={c.cor} type="button" aria-pressed={i === index} className={`gesture-chip season-chip color-${c.cor}`} onClick={() => go(i)}>
            {c.nome}
          </button>
        ))}
      </ChipRow>
      <section className={`season-detail color-${info.cor}`} aria-live="polite">
        <h3>{info.nome}</h3>
        <p className="reading">{info.quando}</p>
        <p className="reading soft">Lembra {info.lembra.charAt(0).toLowerCase() + info.lembra.slice(1)}</p>
      </section>
      <p className="costume-source">
        <span className="source-label">Fonte:</span> {COLORS_SOURCE}
      </p>
    </article>
  )
}

export function LiturgicalYear() {
  return (
    <>
      <Seasons />
      <Colors />
    </>
  )
}
