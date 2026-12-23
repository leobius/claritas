import type { ArtImage } from '../content/images'
import { creditToCarry } from '../content/artCredit'
import { artLight } from '../content/artLight'
import { coverCrop } from '../design/glassPainter'
import { loadFonts, loadImage, toBlob } from './canvas'
import { fitText } from './fitText'

const WIDTH = 1080
const HEIGHT = 1920
const PAD = 84
const PAPER = '#fbfaf8'
const INK = '#1f1b18'
const INK_SOFT = '#4a443e'
const GOLD = '#76581c'
const ART_HEIGHT = 1160
const FADE_FROM = 0.56
const TEXT_BOTTOM = 1690
const FOOTER_TOP = 1752
const HOOK_SIZES = [112, 100, 90, 80, 72] as const
const HOOK_LINES = 5
const LINE_HEIGHT = 1.08
const JPEG_QUALITY = 0.9
const TITLE = (size: number) => `560 ${size}px "Fraunces Variable", Georgia, serif`
const UI = (size: number, weight = 600) => `${weight} ${size}px "Inter Variable", sans-serif`

export interface StoryImageInput {
  readonly gancho: string
  readonly nome: string
  readonly onde: string
  readonly arte?: ArtImage
}

function drawLights(ctx: CanvasRenderingContext2D, colors: readonly string[]): void {
  const spots = [
    { x: 0, y: 1240, r: 620 },
    { x: WIDTH, y: 1330, r: 620 },
    { x: WIDTH / 2, y: 1800, r: 700 },
  ]
  spots.forEach(({ x, y, r }, index) => {
    const glow = ctx.createRadialGradient(x, y, 0, x, y, r)
    glow.addColorStop(0, colors[index] ?? PAPER)
    glow.addColorStop(1, 'rgba(251, 250, 248, 0)')
    ctx.fillStyle = glow
    ctx.fillRect(0, 0, WIDTH, HEIGHT)
  })
}

function drawPainting(ctx: CanvasRenderingContext2D, image: HTMLImageElement, focus: readonly [number, number]): void {
  const layer = document.createElement('canvas')
  layer.width = WIDTH
  layer.height = ART_HEIGHT
  const paint = layer.getContext('2d')
  if (!paint) return
  const crop = coverCrop(image, layer, { x: focus[0] / 100, y: focus[1] / 100 })
  paint.drawImage(image, crop.x, crop.y, crop.width, crop.height, 0, 0, WIDTH, ART_HEIGHT)
  const fade = paint.createLinearGradient(0, ART_HEIGHT * FADE_FROM, 0, ART_HEIGHT)
  fade.addColorStop(0, '#000')
  fade.addColorStop(1, 'rgba(0, 0, 0, 0)')
  paint.globalCompositeOperation = 'destination-in'
  paint.fillStyle = fade
  paint.fillRect(0, 0, WIDTH, ART_HEIGHT)
  ctx.drawImage(layer, 0, 0)
}

function drawText(ctx: CanvasRenderingContext2D, { gancho, nome, onde, arte }: StoryImageInput): void {
  const hook = fitText(gancho, {
    width: WIDTH - PAD * 2,
    sizes: HOOK_SIZES,
    maxLines: HOOK_LINES,
    measure: (size) => (line) => {
      ctx.font = TITLE(size)
      return ctx.measureText(line).width
    },
  })
  const step = hook.size * LINE_HEIGHT
  const top = TEXT_BOTTOM - hook.lines.length * step
  ctx.textBaseline = 'top'
  ctx.fillStyle = GOLD
  ctx.font = UI(36)
  ctx.fillText(onde, PAD, top - 64)
  ctx.fillStyle = INK
  ctx.font = TITLE(hook.size)
  hook.lines.forEach((line, index) => ctx.fillText(line, PAD, top + index * step))
  ctx.font = UI(40, 650)
  ctx.fillText(nome, PAD, FOOTER_TOP - 22)
  ctx.fillStyle = INK_SOFT
  ctx.font = UI(32, 500)
  ctx.fillText('A história está na Claritas', PAD, FOOTER_TOP + 40)
  const credit = creditToCarry(arte)
  if (!credit) return
  ctx.font = UI(20, 400)
  ctx.fillText(credit, PAD, FOOTER_TOP + 104, WIDTH - PAD * 2)
}

export async function renderStoryImage(input: StoryImageInput): Promise<Blob | undefined> {
  await loadFonts([TITLE(100), UI(36), UI(40, 650), UI(32, 500)])
  const image = input.arte ? await loadImage(input.arte.arquivo) : undefined
  const canvas = document.createElement('canvas')
  canvas.width = WIDTH
  canvas.height = HEIGHT
  const ctx = canvas.getContext('2d')
  if (!ctx) return undefined
  const { foco, luz } = artLight(input.arte)
  ctx.fillStyle = PAPER
  ctx.fillRect(0, 0, WIDTH, HEIGHT)
  drawLights(ctx, luz)
  if (image) drawPainting(ctx, image, foco)
  drawText(ctx, input)
  return toBlob(canvas, 'image/jpeg', JPEG_QUALITY)
}
