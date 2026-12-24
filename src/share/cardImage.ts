import { creditToCarry } from '../content/artCredit'
import type { DayCard } from '../content/types'
import { CARD_FOOTER } from './appLinks'
import { loadFonts, loadImage, toBlob } from './canvas'
import { fewestPages, heightOf, layOut, paginate, type Piece } from './cardPages'
import { fitText } from './fitText'
import { balanceText, keepReferences } from './wrap'

const WIDTH = 1200
const HEIGHT = 1600
const PAD = 98
const TEXT_WIDTH = WIDTH - PAD * 2
const TOP = 96
const BOTTOM = HEIGHT - 164
const FOOTER_TOP = HEIGHT - 116
const HEADER_HEIGHT = 96
const CREDIT_HEIGHT = 40
const CREDIT_LINE = 26
const ART_GAP = 44
const ART_SIZES = [430, 340] as const
const ART_MAX = 740
const ART_RATIO = 0.78
const TITLE_SIZES = [104, 92, 80, 70] as const
const TITLE_LINES = 2
const BODY_SIZES = [54, 50, 46, 43] as const
const LEADING = 1.25
const INK = '#2a1f14'
const INK_SOFT = '#5e4a2f'
const GOLD = '#a5823d'
const GOLD_INK = '#7d5f25'
const PAPER = '#f9f3e5'

const caps = (size: number) => `600 ${size}px Cinzel, serif`
const title = (size: number) => `700 ${size}px "Cormorant Garamond", serif`
const body = (size: number, style = '') => `${style} 480 ${size}px "Newsreader Variable", Georgia, serif`.trim()

const CREDIT_FONT = '500 20px "Inter Variable", sans-serif'

const CARD_FONTS = [caps(32), title(104), body(54), body(54, 'italic'), CREDIT_FONT]

export interface CardImageInput {
  readonly card: DayCard
  readonly dateLabel: string
  readonly liturgicalLine: string
}

interface Block extends Piece {
  readonly font: string
  readonly color: string
  readonly lines: readonly string[]
  readonly lineHeight: number
}

type Look = Pick<Block, 'font' | 'color' | 'lineHeight' | 'gapBefore' | 'keepsNext'>

function measureWith(ctx: CanvasRenderingContext2D, font: string): (line: string) => number {
  return (line) => {
    ctx.font = font
    return ctx.measureText(line).width
  }
}

function block(ctx: CanvasRenderingContext2D, text: string, look: Look): Block {
  const lines = balanceText(text, TEXT_WIDTH, measureWith(ctx, look.font))
  return { ...look, lines, height: lines.length * look.lineHeight }
}

function titleBlock(ctx: CanvasRenderingContext2D, text: string): Block {
  const { size } = fitText(text, { width: TEXT_WIDTH, sizes: TITLE_SIZES, maxLines: TITLE_LINES, measure: (size) => measureWith(ctx, title(size)) })
  return block(ctx, text, { font: title(size), color: INK, lineHeight: Math.round(size * 1.02), gapBefore: 14, keepsNext: true })
}

function blocksFor(ctx: CanvasRenderingContext2D, { card, dateLabel, liturgicalLine }: CardImageInput, size: number, isCover = false): readonly Block[] {
  const live = card.paraViverHoje ?? card.pratica
  const lineHeight = Math.round(size * LEADING)
  const reading = (text: string, gapBefore: number, style = '') => block(ctx, keepReferences(text), { font: body(size, style), color: INK, lineHeight, gapBefore })
  const heading = (text: string, gapBefore: number, color = GOLD_INK) => block(ctx, text, { font: caps(32), color, lineHeight: 44, gapBefore, keepsNext: true })
  return [
    heading(dateLabel.toUpperCase(), 0),
    titleBlock(ctx, card.titulo),
    block(ctx, liturgicalLine.toUpperCase(), { font: caps(28), color: INK_SOFT, lineHeight: 40, gapBefore: 14, keepsNext: !isCover }),
    reading(card.texto, 32),
    ...card.costumes.flatMap((costume, index) => [
      ...(index === 0 ? [heading(card.costumes.length > 1 ? 'COSTUMES TRADICIONAIS' : 'COSTUME TRADICIONAL', 44)] : []),
      ...(costume.lenda ? [heading('LENDA PIEDOSA', 24, INK_SOFT)] : []),
      reading(costume.texto, index === 0 || costume.lenda ? 14 : 30),
    ]),
    ...(live ? [heading('PARA VIVER HOJE', 44), reading(live, 14)] : []),
    ...(card.oracao ? [reading(`“${card.oracao}”`, 40, 'italic')] : []),
  ]
}

function drawFrame(ctx: CanvasRenderingContext2D): void {
  ctx.fillStyle = PAPER
  ctx.fillRect(0, 0, WIDTH, HEIGHT)
  ctx.strokeStyle = GOLD
  ctx.lineWidth = 5
  ctx.strokeRect(34, 34, WIDTH - 68, HEIGHT - 68)
  ctx.lineWidth = 2
  ctx.strokeRect(52, 52, WIDTH - 104, HEIGHT - 104)
}

function archPath(ctx: CanvasRenderingContext2D, top: number, height: number, margin: number): void {
  const half = (height * ART_RATIO) / 2
  const left = WIDTH / 2 - half - margin
  const right = WIDTH / 2 + half + margin
  ctx.beginPath()
  ctx.moveTo(left, top + height + margin)
  ctx.lineTo(left, top + half)
  ctx.arc(WIDTH / 2, top + half, half + margin, Math.PI, 0)
  ctx.lineTo(right, top + height + margin)
  ctx.closePath()
}

function drawArt(ctx: CanvasRenderingContext2D, img: HTMLImageElement, top: number, height: number): void {
  const width = height * ART_RATIO
  const scale = Math.max(width / img.width, height / img.height)
  ctx.save()
  archPath(ctx, top, height, 0)
  ctx.clip()
  ctx.imageSmoothingQuality = 'high'
  ctx.drawImage(img, (WIDTH - img.width * scale) / 2, top + (height - img.height * scale) / 2, img.width * scale, img.height * scale)
  ctx.restore()
  ctx.strokeStyle = GOLD
  ctx.lineWidth = 4
  archPath(ctx, top, height, 12)
  ctx.stroke()
}

function drawBlocks(ctx: CanvasRenderingContext2D, blocks: readonly Block[], top: number): void {
  blocks.reduce((y, item, index) => {
    const start = y + (index === 0 ? 0 : item.gapBefore)
    ctx.font = item.font
    ctx.fillStyle = item.color
    item.lines.forEach((line, row) => ctx.fillText(line, WIDTH / 2, start + row * item.lineHeight))
    return start + item.height
  }, top)
}

function drawFooter(ctx: CanvasRenderingContext2D, credit: string | undefined): void {
  ctx.font = caps(27)
  ctx.fillStyle = GOLD_INK
  ctx.fillText(CARD_FOOTER.toUpperCase(), WIDTH / 2, credit ? FOOTER_TOP - CREDIT_HEIGHT : FOOTER_TOP)
  if (!credit) return
  const lines = balanceText(credit, TEXT_WIDTH, measureWith(ctx, CREDIT_FONT))
  ctx.font = CREDIT_FONT
  lines.slice(0, 2).forEach((line, index) => ctx.fillText(line, WIDTH / 2, FOOTER_TOP + index * CREDIT_LINE))
}

function drawFirst(ctx: CanvasRenderingContext2D, blocks: readonly Block[], img: HTMLImageElement | undefined, bottom: number): void {
  const text = heightOf(blocks)
  const art = img ? Math.min(ART_MAX, bottom - TOP - ART_GAP - text) : 0
  const used = text + (img ? art + ART_GAP : 0)
  const top = TOP + (bottom - TOP - used) / 2
  if (img) drawArt(ctx, img, top, art)
  drawBlocks(ctx, blocks, top + used - text)
}

function drawNext(ctx: CanvasRenderingContext2D, blocks: readonly Block[], heading: string): void {
  ctx.font = caps(27)
  ctx.fillStyle = INK_SOFT
  ctx.fillText(heading.toUpperCase(), WIDTH / 2, TOP, TEXT_WIDTH)
  const top = TOP + HEADER_HEIGHT
  drawBlocks(ctx, blocks, top + (BOTTOM - top - heightOf(blocks)) / 2)
}

function pagesFor(ctx: CanvasRenderingContext2D, input: CardImageInput, hasArt: boolean, bottom: number): readonly (readonly Block[])[] {
  const firstRoom = (art: number) => bottom - TOP - (hasArt ? art + ART_GAP : 0)
  const nextRoom = BOTTOM - TOP - HEADER_HEIGHT
  const layouts = BODY_SIZES.flatMap((size) => {
    const blocks = blocksFor(ctx, input, size)
    return ART_SIZES.map((art) => layOut(blocks, firstRoom(art), nextRoom))
  })
  return fewestPages(layouts) ?? paginate(blocksFor(ctx, input, BODY_SIZES[0], true), firstRoom(ART_SIZES[0]), nextRoom)
}

export async function renderCardImages(input: CardImageInput): Promise<readonly Blob[]> {
  await loadFonts(CARD_FONTS)
  const { card } = input
  const img = card.arte ? await loadImage(card.arte.arquivo) : undefined
  const canvas = document.createElement('canvas')
  canvas.width = WIDTH
  canvas.height = HEIGHT
  const ctx = canvas.getContext('2d')
  if (!ctx) return []
  const credit = img ? creditToCarry(card.arte) : undefined
  const bottom = credit ? BOTTOM - CREDIT_HEIGHT : BOTTOM
  const pages = pagesFor(ctx, input, Boolean(img), bottom)
  return pages.reduce<Promise<readonly Blob[]>>(async (done, blocks, index) => {
    const before = await done
    ctx.textAlign = 'center'
    ctx.textBaseline = 'top'
    drawFrame(ctx)
    if (index === 0) drawFirst(ctx, blocks, img, bottom)
    else drawNext(ctx, blocks, `${card.titulo} · ${index + 1} de ${pages.length}`)
    drawFooter(ctx, index === 0 ? credit : undefined)
    const blob = await toBlob(canvas, 'image/png')
    if (!blob) throw new Error(`A imagem ${index + 1} de ${pages.length} não ficou pronta`)
    return [...before, blob]
  }, Promise.resolve([]))
}
