import { glassPanes, paneProgress, type Pane, type Point } from './glass'
import { seededRandom } from './random'

export interface Tint {
  readonly red: number
  readonly green: number
  readonly blue: number
}

export interface PaintedGlass {
  readonly panes: readonly (Pane & { readonly tint: Tint })[]
  readonly width: number
  readonly height: number
}

const PANE_COUNT = 118
const SAMPLE_WIDTH = 60
const CHANNELS = 4
const LEAD = 'rgba(255, 252, 244, 0.95)'
const LEAD_WIDTH = 0.0062
const GOLD_LINE = 'rgba(176, 138, 62, 0.5)'
const GOLD_WIDTH = 0.0016
const VIVID = 1.32
const LIFT = 34
const LIFT_SCALE = 0.86
const FLASH = 0.75
const MAX_CHANNEL = 255

const JEWELS: readonly Tint[] = [
  { red: 44, green: 82, blue: 150 },
  { red: 62, green: 112, blue: 176 },
  { red: 164, green: 52, blue: 62 },
  { red: 38, green: 118, blue: 116 },
  { red: 104, green: 72, blue: 146 },
]
const DARK_BELOW = 128
const JEWEL_SHARE = 0.82

function litTint({ red, green, blue }: Tint, jewel: Tint): Tint {
  const grey = red * 0.3 + green * 0.59 + blue * 0.11
  const share = Math.max(0, 1 - grey / DARK_BELOW) * JEWEL_SHARE
  const lit = (channel: number, gem: number) => {
    const vivid = (grey + (channel - grey) * VIVID) * LIFT_SCALE + LIFT
    return Math.min(MAX_CHANNEL, Math.max(0, vivid * (1 - share) + gem * share))
  }
  return { red: lit(red, jewel.red), green: lit(green, jewel.green), blue: lit(blue, jewel.blue) }
}

export function coverCrop(image: { readonly width: number; readonly height: number }, box: { readonly width: number; readonly height: number }, focus: Point) {
  const scale = Math.max(box.width / image.width, box.height / image.height)
  const width = box.width / scale
  const height = box.height / scale
  return { x: (image.width - width) * focus.x, y: (image.height - height) * focus.y, width, height }
}

function sample(image: HTMLImageElement, width: number, height: number, focus: Point): ImageData | undefined {
  const canvas = document.createElement('canvas')
  canvas.width = SAMPLE_WIDTH
  canvas.height = Math.max(1, Math.round((SAMPLE_WIDTH * height) / width))
  const context = canvas.getContext('2d', { willReadFrequently: true })
  if (!context) return undefined
  const crop = coverCrop({ width: image.naturalWidth, height: image.naturalHeight }, { width, height }, focus)
  context.drawImage(image, crop.x, crop.y, crop.width, crop.height, 0, 0, canvas.width, canvas.height)
  return context.getImageData(0, 0, canvas.width, canvas.height)
}

export function paintGlass(image: HTMLImageElement, width: number, height: number, focus: Point, seed: string): PaintedGlass | undefined {
  const pixels = sample(image, width, height, focus)
  if (!pixels) return undefined
  const panes = glassPanes({ seed, aspect: width / height, count: PANE_COUNT, focus })
  const random = seededRandom(`${seed}:cores`)
  const tintAt = ({ x, y }: Point) => {
    const column = Math.min(pixels.width - 1, Math.floor(x * pixels.width))
    const row = Math.min(pixels.height - 1, Math.floor(y * pixels.height))
    const at = (row * pixels.width + column) * CHANNELS
    const jewel = JEWELS[Math.floor(random() * JEWELS.length)] ?? JEWELS[0]
    return litTint({ red: pixels.data[at] ?? 0, green: pixels.data[at + 1] ?? 0, blue: pixels.data[at + 2] ?? 0 }, jewel)
  }
  return { width, height, panes: panes.map((pane) => ({ ...pane, tint: tintAt(pane.center) })) }
}

function trace(context: CanvasRenderingContext2D, { corners }: Pane, width: number, height: number): void {
  context.beginPath()
  corners.forEach(([x, y], index) => (index === 0 ? context.moveTo(x * width, y * height) : context.lineTo(x * width, y * height)))
  context.closePath()
}

function smooth(share: number): number {
  return share * share * (3 - 2 * share)
}

export function drawGlass(context: CanvasRenderingContext2D, glass: PaintedGlass, touch: Point, time: number): void {
  const { width, height, panes } = glass
  context.clearRect(0, 0, width, height)
  context.lineJoin = 'round'
  for (const pane of panes) {
    const share = paneProgress(pane.center, touch, time)
    if (share >= 1) continue
    const flash = Math.sin(share * Math.PI) * FLASH
    const channel = (value: number) => Math.round(value + (MAX_CHANNEL - value) * flash)
    context.globalAlpha = 1 - smooth(share)
    trace(context, pane, width, height)
    context.fillStyle = `rgb(${channel(pane.tint.red)}, ${channel(pane.tint.green)}, ${channel(pane.tint.blue)})`
    context.fill()
    context.strokeStyle = LEAD
    context.lineWidth = width * LEAD_WIDTH
    context.stroke()
    context.strokeStyle = GOLD_LINE
    context.lineWidth = width * GOLD_WIDTH
    context.stroke()
  }
  context.globalAlpha = 1
}
