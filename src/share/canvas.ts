const FONT_SAMPLE = 'Aáçãõ “”'

export function loadImage(src: string): Promise<HTMLImageElement | undefined> {
  return new Promise((resolve) => {
    const img = new Image()
    img.onload = () => resolve(img)
    img.onerror = () => resolve(undefined)
    img.src = src
  })
}

export async function loadFonts(fonts: readonly string[]): Promise<void> {
  if (!document.fonts) return
  await Promise.all(fonts.map((font) => document.fonts.load(font, FONT_SAMPLE).catch(() => undefined)))
  await document.fonts.ready
}

export function toBlob(canvas: HTMLCanvasElement, type: 'image/png' | 'image/jpeg', quality?: number): Promise<Blob | undefined> {
  return new Promise((resolve) => canvas.toBlob((blob) => resolve(blob ?? undefined), type, quality))
}
