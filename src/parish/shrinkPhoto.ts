const LONGEST_SIDE = 1600
const QUALITY = 0.84

export function fitInside(width: number, height: number, limit: number = LONGEST_SIDE): readonly [number, number] {
  const scale = Math.min(1, limit / Math.max(width, height))
  return [Math.round(width * scale), Math.round(height * scale)]
}

export async function shrinkPhoto(file: Blob): Promise<Blob> {
  const image = await createImageBitmap(file, { imageOrientation: 'from-image' })
  try {
    const [width, height] = fitInside(image.width, image.height)
    const canvas = Object.assign(document.createElement('canvas'), { width, height })
    const context = canvas.getContext('2d')
    if (!context) throw new Error('Este aparelho não abriu a foto')
    context.drawImage(image, 0, 0, width, height)
    return await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error('A foto não pôde ser gravada'))), 'image/jpeg', QUALITY)
    })
  } finally {
    image.close()
  }
}
