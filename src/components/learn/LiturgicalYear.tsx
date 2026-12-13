import { Suspense, useCallback, useMemo, useState } from 'react'
import { chapterAt, type Choreography } from '../../animations/choreography'
import { LazyAnimationPlayer, type AnimationEntry } from '../../animations/registry'
import { useApp } from '../../app/context'
import { COLORS, COLORS_SOURCE, YEAR_PARTS, liturgicalYearMap, type YearPartId } from '../../content/learn/liturgicalYear'
import { addDays, fromIsoKey } from '../../liturgy/dates'
import { shortDate } from '../../liturgy/labels'
import { MONTH_NAMES } from '../../liturgy/titles'
import { YearWheel } from './YearWheel'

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
      <div className="gesture-picker" role="tablist" aria-label="Tempos do ano litúrgico">
        {YEAR_PARTS.map((p) => (
          <button key={p.id} type="button" role="tab" aria-selected={p.id === selected} className={`gesture-chip season-chip color-${p.cor}`} onClick={() => setSelected(p.id)}>
            {p.id === 'comum-1' ? 'Tempo Comum I' : p.id === 'comum-2' ? 'Tempo Comum II' : p.nome}
          </button>
        ))}
      </div>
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

function Colors() {
  const [index, setIndex] = useState(0)
  const [seek, setSeek] = useState<{ readonly time: number | undefined; readonly token: number }>({ time: undefined, token: 0 })
  const [timeline, setTimeline] = useState<Pick<Choreography, 'chapters' | 'duration'> | null>(null)
  const onProgress = useCallback(
    (seconds: number) => {
      if (timeline?.chapters) setIndex(chapterAt(timeline.chapters, timeline.duration, seconds))
    },
    [timeline],
  )
  const pick = (i: number) => {
    setIndex(i)
    setSeek((s) => ({ time: timeline?.chapters?.[i] ?? 0, token: s.token + 1 }))
  }
  const info = COLORS[index]
  return (
    <article className="panel liturgical-colors">
      <p className="eyebrow">As cores</p>
      <h2 className="panel-heading">Por que o padre muda de cor?</h2>
      <p className="reading">A cor dos paramentos mostra, com um olhar, o tempo ou a festa que a Igreja está celebrando.</p>
      <Suspense fallback={<p className="animation-fallback">Carregando a animação…</p>}>
        <LazyAnimationPlayer entry={COLORS_ENTRY} seekTo={seek.time} seekToken={seek.token} onProgress={onProgress} onLoad={setTimeline} />
      </Suspense>
      <div className="gesture-picker" role="tablist" aria-label="Cores litúrgicas">
        {COLORS.map((c, i) => (
          <button key={c.cor} type="button" role="tab" aria-selected={i === index} className={`gesture-chip season-chip color-${c.cor}`} onClick={() => pick(i)}>
            {c.nome}
          </button>
        ))}
      </div>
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
