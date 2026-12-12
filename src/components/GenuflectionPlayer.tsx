import { useEffect, useRef, useState } from 'react'
import { kneelAmount } from '../animations/genuflectionPose'
import type { SceneHandle } from '../animations/genuflectionScene'

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function GenuflectionPlayer() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [playing, setPlaying] = useState(() => !prefersReducedMotion())
  const [failed, setFailed] = useState(false)
  const sceneRef = useRef<SceneHandle | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    let cancelled = false
    let frame = 0
    let visible = true
    let started = performance.now()

    const fit = () => sceneRef.current?.resize(canvas.clientWidth, canvas.clientHeight)
    const tick = (now: number) => {
      if (cancelled) return
      if (visible && !document.hidden) sceneRef.current?.render(kneelAmount((now - started) / 1000))
      frame = requestAnimationFrame(tick)
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
    })

    import('../animations/genuflectionScene')
      .then(({ createGenuflectionScene }) => {
        if (cancelled) return
        sceneRef.current = createGenuflectionScene(canvas)
        fit()
        observer.observe(canvas)
        if (playing) {
          started = performance.now()
          frame = requestAnimationFrame(tick)
        } else {
          sceneRef.current.render(1)
        }
      })
      .catch(() => setFailed(true))

    window.addEventListener('resize', fit)
    return () => {
      cancelled = true
      cancelAnimationFrame(frame)
      observer.disconnect()
      window.removeEventListener('resize', fit)
      sceneRef.current?.dispose()
      sceneRef.current = null
    }
  }, [playing])

  if (failed) {
    return <p className="animation-fallback">Não foi possível carregar a animação neste aparelho. Siga os passos abaixo.</p>
  }

  return (
    <figure className="animation">
      <canvas ref={canvasRef} className="animation-canvas" aria-label="Animação de uma pessoa fazendo a genuflexão diante do sacrário" role="img" />
      <button type="button" className="animation-toggle" onClick={() => setPlaying((p) => !p)}>
        {playing ? 'Pausar' : 'Ver em movimento'}
      </button>
    </figure>
  )
}
