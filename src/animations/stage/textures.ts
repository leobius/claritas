import { CanvasTexture, SRGBColorSpace } from 'three'

type Paint = (context: CanvasRenderingContext2D, size: number) => void

function painted(size: number, paint: Paint): CanvasTexture {
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const context = canvas.getContext('2d')
  if (!context) throw new Error('O aparelho não desenha em canvas')
  paint(context, size)
  const texture = new CanvasTexture(canvas)
  texture.colorSpace = SRGBColorSpace
  return texture
}

type Stop = readonly [number, string]

function radialFill(context: CanvasRenderingContext2D, x: number, y: number, radius: number, stops: readonly Stop[]): void {
  const gradient = context.createRadialGradient(x, y, 0, x, y, radius)
  stops.forEach(([at, color]) => gradient.addColorStop(at, color))
  context.fillStyle = gradient
  context.fillRect(0, 0, context.canvas.width, context.canvas.height)
}

export function goldMatcap(): CanvasTexture {
  return painted(256, (context, size) => {
    const linear = context.createLinearGradient(0, 0, size * 0.35, size)
    linear.addColorStop(0, '#fff0bd')
    linear.addColorStop(0.3, '#ecc062')
    linear.addColorStop(0.52, '#a9772b')
    linear.addColorStop(0.62, '#7a4f1c')
    linear.addColorStop(0.74, '#c99544')
    linear.addColorStop(1, '#6d4518')
    context.fillStyle = linear
    context.fillRect(0, 0, size, size)
    radialFill(context, size * 0.34, size * 0.24, size * 0.26, [
      [0, 'rgba(255,252,232,0.98)'],
      [0.35, 'rgba(255,240,190,0.55)'],
      [1, 'rgba(255,230,160,0)'],
    ])
    radialFill(context, size * 0.8, size * 0.66, size * 0.2, [
      [0, 'rgba(255,214,140,0.7)'],
      [1, 'rgba(255,214,140,0)'],
    ])
  })
}

export function softDisc(stops: readonly Stop[], size = 128): CanvasTexture {
  return painted(size, (context) => radialFill(context, size / 2, size / 2, size / 2, stops))
}

export const glowTexture = () =>
  softDisc([
    [0, 'rgba(255,255,255,1)'],
    [0.18, 'rgba(255,255,255,0.62)'],
    [0.5, 'rgba(255,255,255,0.16)'],
    [1, 'rgba(255,255,255,0)'],
  ])

export const contactTexture = () =>
  softDisc([
    [0, 'rgba(255,255,255,0.75)'],
    [0.45, 'rgba(255,255,255,0.42)'],
    [1, 'rgba(255,255,255,0)'],
  ])

export function beamTexture(): CanvasTexture {
  return painted(256, (context, size) => {
    const image = context.createImageData(size, size)
    for (let y = 0; y < size; y++) {
      const v = 1 - y / (size - 1)
      const along = Math.min(1, v / 0.1) * (1 - v) ** 1.35
      for (let x = 0; x < size; x++) {
        const u = x / (size - 1)
        const across = Math.sin(Math.PI * u) ** 2
        const streaks = 0.72 + 0.16 * Math.sin(u * 23 + 0.7) + 0.12 * Math.sin(u * 51)
        const at = (y * size + x) * 4
        image.data.set([255, 255, 255, Math.round(255 * along * across * streaks)], at)
      }
    }
    context.putImageData(image, 0, 0)
  })
}
