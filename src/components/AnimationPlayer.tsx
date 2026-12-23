import { useEffect, useRef, useState, type ReactNode } from 'react'
import type { SceneHandle } from '../animations/churchScene'
import type { Choreography } from '../animations/choreography'
import { loadFigures } from '../animations/figures/library'
import { disposeChurch, loadChurch } from '../animations/church/library'
import type { AnimationEntry } from '../animations/registry'
import { vestmentOn } from '../animations/vestments'
import { useAmbience } from '../ambience/context'
import { dayPlan, type AmbiencePlan } from '../ambience/plans'
import { useApp } from '../app/context'
import { liturgicalDay } from '../liturgy/calendar'
import { fromIsoKey } from '../liturgy/dates'
import { prefersStill } from '../app/prefersStill'
import { useSwipe } from '../app/useSwipe'
import { Icon } from './ui/Icon'
import { SoundButton } from './ui/SoundButton'

const MAX_FRAME_STEP = 0.1

interface Props {
  readonly entry: AnimationEntry
  readonly seekTo?: number
  readonly seekToken?: number
  readonly onProgress?: (seconds: number) => void
  readonly onLoad?: (choreography: Choreography) => void
  readonly top?: ReactNode
  readonly heading?: ReactNode
  readonly tag?: string
  readonly onStep?: (direction: -1 | 1) => void
  readonly stepLabels?: readonly [string, string]
  readonly som?: AmbiencePlan
}

const stay = () => undefined

function stillTime(choreography: Choreography, elapsed: number | null): number {
  if (elapsed === null) return choreography.staticTime
  return choreography.stillAt ? choreography.stillAt(elapsed) : elapsed
}

export function AnimationPlayer({ entry, seekTo, seekToken, onProgress, onLoad, top, heading, tag, onStep, stepLabels = ['Anterior', 'Próxima'], som }: Props) {
  const { todayKey } = useApp()
  useAmbience(som ?? dayPlan(liturgicalDay(fromIsoKey(todayKey))))
  const dayVestment = vestmentOn(todayKey)
  const swipe = useSwipe(onStep ?? stay)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [playing, setPlaying] = useState(() => !prefersStill())
  const [failedId, setFailedId] = useState<string | null>(null)
  const [caption, setCaption] = useState('')
  const [choreography, setChoreography] = useState<Choreography | null>(null)
  const sceneRef = useRef<SceneHandle | null>(null)
  const elapsedRef = useRef<number | null>(null)
  const seekRef = useRef(seekTo)
  const progressRef = useRef(onProgress)
  const loadRef = useRef(onLoad)
  const playingRef = useRef(playing)
  const choreographyRef = useRef(choreography)
  useEffect(() => {
    progressRef.current = onProgress
    loadRef.current = onLoad
    seekRef.current = seekTo
    playingRef.current = playing
    choreographyRef.current = choreography
  })

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    let cancelled = false
    let current: Choreography | null = null
    const draw = () => {
      if (!current || !sceneRef.current) return
      const t = stillTime(current, elapsedRef.current)
      sceneRef.current.render(t)
      setCaption(current.caption(t))
    }
    const fit = () => {
      sceneRef.current?.resize(canvas.clientWidth, canvas.clientHeight)
      draw()
    }
    const resizer = new ResizeObserver(fit)

    const loadStage = async () => {
      const loaded = await entry.load()
      const [{ createChurchScene }, figures, church] = await Promise.all([import('../animations/churchScene'), loadFigures(), loadChurch(loaded.props?.includes('confessional') ?? false)])
      return { loaded, createChurchScene, figures, church }
    }

    loadStage()
      .then(({ loaded, createChurchScene, figures, church }) => {
        if (cancelled) {
          disposeChurch(church)
          return
        }
        try {
          sceneRef.current = createChurchScene(canvas, loaded, figures, church, dayVestment)
        } catch (error) {
          disposeChurch(church)
          throw error
        }
        current = loaded
        resizer.observe(canvas)
        if (elapsedRef.current === null && seekRef.current !== undefined) elapsedRef.current = seekRef.current
        fit()
        setChoreography(loaded)
        loadRef.current?.(loaded)
      })
      .catch(() => {
        if (!cancelled) setFailedId(entry.id)
      })

    return () => {
      cancelled = true
      resizer.disconnect()
      sceneRef.current?.dispose()
      sceneRef.current = null
      setChoreography(null)
    }
  }, [entry, dayVestment])

  useEffect(() => {
    if (seekTo === undefined) return
    elapsedRef.current = seekTo
    const current = choreographyRef.current
    if (!current || !sceneRef.current || playingRef.current) return
    const t = stillTime(current, seekTo)
    sceneRef.current.render(t)
    setCaption(current.caption(t))
  }, [seekTo, seekToken])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!choreography || !playing || !canvas) return
    let frame = 0
    let visible = true
    let last = performance.now()
    let shown = ''
    if (elapsedRef.current === null) elapsedRef.current = 0
    const tick = (now: number) => {
      if (visible && !document.hidden && sceneRef.current) {
        const t = (elapsedRef.current ?? 0) + Math.min(MAX_FRAME_STEP, (now - last) / 1000)
        elapsedRef.current = t
        sceneRef.current.render(t)
        progressRef.current?.(t)
        const next = choreography.caption(t)
        if (next !== shown) {
          shown = next
          setCaption(next)
        }
      }
      last = now
      frame = requestAnimationFrame(tick)
    }
    const observer = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
    })
    observer.observe(canvas)
    frame = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
    }
  }, [choreography, playing])

  if (failedId === entry.id) {
    return <p className="scene-fallback">Não foi possível carregar a animação neste aparelho. Siga os passos abaixo.</p>
  }

  return (
    <figure className={`scene${choreography ? ' is-ready' : ''}`} {...swipe}>
      <canvas ref={canvasRef} className="scene-canvas" aria-label={entry.label} role="img" />
      {!choreography && <p className="scene-wait">Abrindo as portas da Igreja…</p>}
      {top && <div className="scene-top">{top}</div>}
      <figcaption className="scene-text">
        {heading}
        <p className="scene-caption" aria-live={playing ? 'off' : 'polite'}>
          {caption}
        </p>
        <div className="scene-controls">
          {tag && <span className="scene-chip">{tag}</span>}
          <SoundButton />
          {onStep && (
            <button type="button" className="glass-button" aria-label={stepLabels[0]} onClick={() => onStep(-1)}>
              <Icon name="voltar" />
            </button>
          )}
          <button type="button" className="glass-button" aria-label={playing ? 'Pausar' : 'Ver em movimento'} onClick={() => setPlaying((p) => !p)}>
            <Icon name={playing ? 'pausa' : 'tocar'} />
          </button>
          {onStep && (
            <button type="button" className="glass-button" aria-label={stepLabels[1]} onClick={() => onStep(1)}>
              <Icon name="avancar" />
            </button>
          )}
        </div>
      </figcaption>
    </figure>
  )
}
