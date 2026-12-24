import { useEffect, useRef, useState } from 'react'
import { prefersStill } from '../../app/prefersStill'
import type { Point } from '../../design/glass'
import { drawGlass, paintGlass, type PaintedGlass } from '../../design/glassPainter'

const OPENING_MS = 1300
const MAX_RATIO = 2
const PAGE_ENTRANCE_MS = 260
const NO_TOUCH: Point = { x: 0, y: 0 }

interface Props {
  readonly src: string
  readonly seed: string
  readonly focus: Point
  readonly touch: Point | null
}

const pageSettled = () => new Promise((resolve) => setTimeout(resolve, PAGE_ENTRANCE_MS))

async function prepare(canvas: HTMLCanvasElement, { src, seed, focus }: Omit<Props, 'touch'>): Promise<PaintedGlass | undefined> {
  const image = new Image()
  image.src = src
  await Promise.all([image.decode(), pageSettled()])
  const ratio = Math.min(window.devicePixelRatio, MAX_RATIO)
  const { clientWidth, clientHeight } = canvas
  if (clientWidth === 0 || clientHeight === 0) return undefined
  return paintGlass(image, clientWidth * ratio, clientHeight * ratio, focus, seed)
}

function animate(context: CanvasRenderingContext2D, glass: PaintedGlass, touch: Point): () => void {
  const start = performance.now()
  let frame = 0
  const step = (now: number) => {
    const time = Math.min(1, (now - start) / OPENING_MS)
    drawGlass(context, glass, touch, time)
    if (time < 1) frame = requestAnimationFrame(step)
  }
  frame = requestAnimationFrame(step)
  return () => cancelAnimationFrame(frame)
}

export function StainedGlass({ src, seed, focus, touch }: Props) {
  const ref = useRef<HTMLCanvasElement>(null)
  const isClosed = useRef(false)
  const [glass, setGlass] = useState<PaintedGlass | undefined>(undefined)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas || glass) return
    let isCurrent = true
    prepare(canvas, { src, seed, focus })
      .then((painted) => {
        if (isCurrent) setGlass(painted)
      })
      .catch((error: unknown) => console.error('O vitral não pôde ser desenhado', error))
    return () => {
      isCurrent = false
    }
  }, [src, seed, focus, glass])

  useEffect(() => {
    const canvas = ref.current
    const context = canvas?.getContext('2d')
    if (!canvas || !context || !glass) return
    if (canvas.width !== glass.width) canvas.width = glass.width
    if (canvas.height !== glass.height) canvas.height = glass.height
    canvas.dataset.pronto = ''
    const wasClosed = isClosed.current
    isClosed.current = touch === null
    if (!touch) return drawGlass(context, glass, NO_TOUCH, 0)
    if (!wasClosed || prefersStill()) return drawGlass(context, glass, touch, 1)
    return animate(context, glass, touch)
  }, [glass, touch])

  return <canvas ref={ref} className="stained-glass" aria-hidden="true" />
}
