import { Suspense, useCallback, useMemo, useState } from 'react'
import { chapterAt, type Choreography } from '../../animations/choreography'
import { LazyAnimationPlayer, type AnimationEntry } from '../../animations/registry'
import { VESTMENT_HEX } from '../../animations/vestments'
import { useApp } from '../../app/context'
import { liturgicalDay } from '../../liturgy/calendar'
import { fromIsoKey } from '../../liturgy/dates'
import { COLOR_NAME } from '../../liturgy/labels'
import { MASS_PARTS } from '../../missal'

export function MassGuide() {
  const { todayKey } = useApp()
  const color = liturgicalDay(fromIsoKey(todayKey)).color
  const [index, setIndex] = useState(0)
  const [seek, setSeek] = useState({ time: 0, token: 0 })
  const [timeline, setTimeline] = useState<Pick<Choreography, 'chapters' | 'duration'> | null>(null)

  const entry = useMemo<AnimationEntry>(
    () => ({
      id: `missa-${color}`,
      title: 'A Missa parte por parte',
      description: '',
      label: 'Animação da Missa: o sacerdote no altar, o leitor no ambão e um fiel no banco, que fica de pé, senta e ajoelha a cada parte',
      notes: [],
      load: () => import('../../animations/massGuidePose').then((m) => m.massGuide(VESTMENT_HEX[color])),
    }),
    [color],
  )

  const go = (next: number) => {
    const clamped = Math.max(0, Math.min(MASS_PARTS.length - 1, next))
    setIndex(clamped)
    setSeek((s) => ({ time: timeline?.chapters?.[clamped] ?? 0, token: s.token + 1 }))
  }

  const onProgress = useCallback(
    (seconds: number) => {
      if (!timeline?.chapters) return
      setIndex(chapterAt(timeline.chapters, timeline.duration, seconds))
    },
    [timeline],
  )

  const part = MASS_PARTS[index]
  return (
    <article className="panel mass-guide">
      <p className="eyebrow">{part.rito}</p>
      <h2 className="panel-heading">{part.nome}</h2>
      <p className="mass-guide-meta">
        <span className={`posture posture-${part.postura.replace(/\s/g, '-')}`}>{part.postura}</span>
        <span>
          Parte {index + 1} de {MASS_PARTS.length}
        </span>
      </p>
      <Suspense fallback={<p className="animation-fallback">Carregando a animação…</p>}>
        <LazyAnimationPlayer entry={entry} seekTo={seek.time} seekToken={seek.token} onProgress={onProgress} onLoad={setTimeline} />
      </Suspense>
      <div className="mass-guide-nav">
        <button type="button" className="button secondary" onClick={() => go(index - 1)} disabled={index === 0}>
          Anterior
        </button>
        <button type="button" className="button secondary" onClick={() => go(index + 1)} disabled={index === MASS_PARTS.length - 1}>
          Próxima
        </button>
      </div>
      <p className="reading">{part.oQueAcontece}</p>
      {part.resposta && <p className="mass-response">{part.resposta}</p>}
      <p className="gesture-notes-inline">Na animação, a casula do sacerdote é {COLOR_NAME[color]}, a cor litúrgica de hoje.</p>
    </article>
  )
}
