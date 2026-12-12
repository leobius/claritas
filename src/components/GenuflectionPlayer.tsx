import { useEffect, useRef, useState } from 'react'
import { KNEEL_TIME } from '../animations/genuflectionPose'
import type { SceneHandle } from '../animations/genuflectionScene'

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function GenuflectionPlayer() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [playing, setPlaying] = useState(() => !prefersReducedMotion())
  const [ready, setReady] = useState(false)
  const [failed, setFailed] = useState(false)
  const sceneRef = useRef<SceneHandle | null>(null)
  const elapsedRef = useRef(playing ? 0 : KNEEL_TIME)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    let cancelled = false
    const fit = () => {
      sceneRef.current?.resize(canvas.clientWidth, canvas.clientHeight)
      sceneRef.current?.render(elapsedRef.current)
    }
    const resizer = new ResizeObserver(fit)

    import('../animations/genuflectionScene')
      .then(({ createGenuflectionScene }) => {
        if (cancelled) return
        sceneRef.current = createGenuflectionScene(canvas)
        resizer.observe(canvas)
        fit()
        setReady(true)
      })
      .catch(() => setFailed(true))

    return () => {
      cancelled = true
      resizer.disconnect()
      sceneRef.current?.dispose()
      sceneRef.current = null
      setReady(false)
    }
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!ready || !playing || !canvas) return
    let frame = 0
    let visible = true
    let last = performance.now()
    const tick = (now: number) => {
      const active = visible && !document.hidden
      if (active) {
        elapsedRef.current += Math.min(0.1, (now - last) / 1000)
        sceneRef.current?.render(elapsedRef.current)
      }
      last = now
      frame = requestAnimationFrame(tick)
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
    })
    observer.observe(canvas)
    frame = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
    }
  }, [ready, playing])

  if (failed) {
    return <p className="animation-fallback">Não foi possível carregar a animação neste aparelho. Siga os passos abaixo.</p>
  }

  return (
    <figure className="animation">
      <canvas ref={canvasRef} className="animation-canvas" aria-label="Animação de uma pessoa que caminha pela nave da igreja e faz a genuflexão diante do sacrário" role="img" />
      <button type="button" className="animation-toggle" onClick={() => setPlaying((p) => !p)}>
        {playing ? 'Pausar' : 'Ver em movimento'}
      </button>
    </figure>
  )
}
