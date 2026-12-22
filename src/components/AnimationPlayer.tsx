import { useEffect, useRef, useState } from 'react'
import type { SceneHandle } from '../animations/churchScene'
import type { Choreography } from '../animations/choreography'
import { loadFigures } from '../animations/figures/library'
import type { AnimationEntry } from '../animations/registry'

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
const MAX_FRAME_STEP = 0.1

interface Props {
  readonly entry: AnimationEntry
  readonly seekTo?: number
  /** Muda a cada pedido de salto, para repetir o salto ao mesmo ponto. */
  readonly seekToken?: number
  readonly onProgress?: (seconds: number) => void
  readonly onLoad?: (choreography: Choreography) => void
}

function stillTime(choreography: Choreography, elapsed: number | null): number {
  if (elapsed === null) return choreography.staticTime
  return choreography.stillAt ? choreography.stillAt(elapsed) : elapsed
}

export function AnimationPlayer({ entry, seekTo, seekToken, onProgress, onLoad }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [playing, setPlaying] = useState(() => !prefersReducedMotion())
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

    Promise.all([entry.load(), import('../animations/churchScene'), loadFigures()])
      .then(([loaded, { createChurchScene }, figures]) => {
        if (cancelled) return
        current = loaded
        sceneRef.current = createChurchScene(canvas, loaded, figures)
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
  }, [entry])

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
    return <p className="animation-fallback">Não foi possível carregar a animação neste aparelho. Siga os passos abaixo.</p>
  }

  return (
    <figure className="animation">
      <div className="animation-stage">
        <canvas ref={canvasRef} className="animation-canvas" aria-label={entry.label} role="img" />
        <figcaption className="animation-caption" aria-live="polite">
          {caption}
        </figcaption>
      </div>
      <button type="button" className="animation-toggle" onClick={() => setPlaying((p) => !p)}>
        {playing ? 'Pausar' : 'Ver em movimento'}
      </button>
    </figure>
  )
}
