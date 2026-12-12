import { useEffect, useRef, useState } from 'react'
import type { SceneHandle } from '../animations/churchScene'
import type { Choreography } from '../animations/choreography'
import type { AnimationEntry } from '../animations/registry'

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
const MAX_FRAME_STEP = 0.1

interface Props {
  readonly entry: AnimationEntry
}

export function AnimationPlayer({ entry }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [playing, setPlaying] = useState(() => !prefersReducedMotion())
  const [failed, setFailed] = useState(false)
  const [caption, setCaption] = useState('')
  const [choreography, setChoreography] = useState<Choreography | null>(null)
  const sceneRef = useRef<SceneHandle | null>(null)
  const elapsedRef = useRef<number | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    let cancelled = false
    let current: Choreography | null = null
    const draw = () => {
      if (!current || !sceneRef.current) return
      const t = elapsedRef.current ?? current.staticTime
      sceneRef.current.render(t)
      setCaption(current.caption(t))
    }
    const fit = () => {
      sceneRef.current?.resize(canvas.clientWidth, canvas.clientHeight)
      draw()
    }
    const resizer = new ResizeObserver(fit)

    Promise.all([entry.load(), import('../animations/churchScene')])
      .then(([loaded, { createChurchScene }]) => {
        if (cancelled) return
        current = loaded
        sceneRef.current = createChurchScene(canvas, loaded)
        resizer.observe(canvas)
        fit()
        setChoreography(loaded)
      })
      .catch(() => setFailed(true))

    return () => {
      cancelled = true
      resizer.disconnect()
      sceneRef.current?.dispose()
      sceneRef.current = null
      setChoreography(null)
    }
  }, [entry])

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

  if (failed) {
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
