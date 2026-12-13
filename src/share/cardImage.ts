import type { DayCard } from '../content/types'
import { CARD_FOOTER } from './appLinks'
import { wrapText } from './wrap'

const WIDTH = 1080
const PAD = 96
const INK = '#2a1f14'
const GOLD = '#a5823d'
const PAPER = '#f9f3e5'

export interface CardImageInput {
  readonly card: DayCard
  readonly dateLabel: string
  readonly liturgicalLine: string
}

interface Block {
  readonly font: string
  readonly color: string
  readonly lines: readonly string[]
  readonly lineHeight: number
  readonly gapBefore: number
}

function loadImage(src: string): Promise<HTMLImageElement | undefined> {
  return new Promise((resolve) => {
    const img = new Image()
    img.onload = () => resolve(img)
    img.onerror = () => resolve(undefined)
    img.src = src
  })
}

function block(ctx: CanvasRenderingContext2D, text: string, font: string, color: string, lineHeight: number, gapBefore: number): Block {
  ctx.font = font
  return { font, color, lineHeight, gapBefore, lines: wrapText(text, WIDTH - PAD * 2, (line) => ctx.measureText(line).width) }
}

function blocksFor(ctx: CanvasRenderingContext2D, { card, dateLabel, liturgicalLine }: CardImageInput): readonly Block[] {
  const live = card.paraViverHoje ?? card.pratica
  const caps = (size: number) => `600 ${size}px Cinzel, serif`
  const serif = (size: number, weight = 500, style = '') => `${style} ${weight} ${size}px "Cormorant Garamond", serif`.trim()
  return [
    block(ctx, dateLabel.toUpperCase(), caps(26), GOLD, 40, 0),
    block(ctx, card.titulo, serif(70, 600), INK, 78, 14),
    block(ctx, liturgicalLine.toUpperCase(), caps(22), '#5e4a2f', 34, 10),
    block(ctx, card.texto, serif(38), INK, 52, 34),
    ...(card.costumes.length > 0 ? [block(ctx, card.costumes.length > 1 ? 'COSTUMES TRADICIONAIS' : 'COSTUME TRADICIONAL', caps(24), GOLD, 36, 40)] : []),
    ...card.costumes.flatMap((costume) => [
      ...(costume.lenda ? [block(ctx, 'LENDA PIEDOSA', caps(20), '#7a5a22', 30, 12)] : []),
      block(ctx, costume.texto, serif(38), INK, 52, 10),
    ]),
    ...(live ? [block(ctx, 'PARA VIVER HOJE', caps(24), GOLD, 36, 36), block(ctx, live, serif(36), INK, 50, 10)] : []),
    ...(card.oracao ? [block(ctx, `“${card.oracao}”`, serif(38, 500, 'italic'), INK, 52, 34)] : []),
  ]
}

function drawFrame(ctx: CanvasRenderingContext2D, height: number): void {
  ctx.fillStyle = PAPER
  ctx.fillRect(0, 0, WIDTH, height)
  ctx.strokeStyle = GOLD
  ctx.lineWidth = 4
  ctx.strokeRect(36, 36, WIDTH - 72, height - 72)
  ctx.lineWidth = 1.5
  ctx.strokeRect(52, 52, WIDTH - 104, height - 104)
}

function drawArt(ctx: CanvasRenderingContext2D, img: HTMLImageElement, top: number): void {
  const w = 460
  const h = 600
  const x = (WIDTH - w) / 2
  ctx.save()
  ctx.beginPath()
  ctx.moveTo(x, top + h)
  ctx.lineTo(x, top + w / 2)
  ctx.arc(x + w / 2, top + w / 2, w / 2, Math.PI, 0)
  ctx.lineTo(x + w, top + h)
  ctx.closePath()
  ctx.clip()
  const scale = Math.max(w / img.width, h / img.height)
  ctx.drawImage(img, x + (w - img.width * scale) / 2, top + (h - img.height * scale) / 2, img.width * scale, img.height * scale)
  ctx.restore()
  ctx.strokeStyle = GOLD
  ctx.lineWidth = 3
  ctx.beginPath()
  ctx.moveTo(x - 10, top + h + 10)
  ctx.lineTo(x - 10, top + w / 2)
  ctx.arc(x + w / 2, top + w / 2, w / 2 + 10, Math.PI, 0)
  ctx.lineTo(x + w + 10, top + h + 10)
  ctx.closePath()
  ctx.stroke()
}

const CARD_FONTS = ['600 26px Cinzel', '500 38px "Cormorant Garamond"', '600 70px "Cormorant Garamond"', 'italic 500 38px "Cormorant Garamond"']
const FONT_SAMPLE = 'Aáçãõ “”'

// fonts.ready não espera fontes que a tela ainda não usou; o canvas cairia na fonte padrão.
async function loadCardFonts(): Promise<void> {
  if (!document.fonts) return
  await Promise.all(CARD_FONTS.map((font) => document.fonts.load(font, FONT_SAMPLE).catch(() => undefined)))
  await document.fonts.ready
}

export async function renderCardImage(input: CardImageInput): Promise<Blob | undefined> {
  await loadCardFonts()
  const img = input.card.arte ? await loadImage(input.card.arte.arquivo) : undefined
  const canvas = document.createElement('canvas')
  const ctx = canvas.getContext('2d')
  if (!ctx) return undefined
  const blocks = blocksFor(ctx, input)
  const artHeight = img ? 680 : 0
  const textHeight = blocks.reduce((sum, b) => sum + b.gapBefore + b.lines.length * b.lineHeight, 0)
  const height = Math.round(PAD + 30 + artHeight + textHeight + 150)
  canvas.width = WIDTH
  canvas.height = height
  drawFrame(ctx, height)
  if (img) drawArt(ctx, img, PAD + 20)
  ctx.textAlign = 'center'
  ctx.textBaseline = 'top'
  const end = blocks.reduce((y, b) => {
    ctx.font = b.font
    ctx.fillStyle = b.color
    b.lines.forEach((line, i) => ctx.fillText(line, WIDTH / 2, y + b.gapBefore + i * b.lineHeight))
    return y + b.gapBefore + b.lines.length * b.lineHeight
  }, PAD + 30 + artHeight)
  ctx.font = '600 24px Cinzel, serif'
  ctx.fillStyle = GOLD
  ctx.fillText(CARD_FOOTER.toUpperCase(), WIDTH / 2, end + 60)
  return new Promise((resolve) => canvas.toBlob((blob) => resolve(blob ?? undefined), 'image/png'))
}
