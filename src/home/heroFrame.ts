export interface Size {
  readonly width: number
  readonly height: number
}

const FACE_X = 0.5
const FACE_Y = 0.42
const PERCENT = 100

function offset(shown: number, box: number, focus: number, target: number): number {
  const wanted = box * target - (shown * focus) / PERCENT
  const lowest = Math.min(0, box - shown)
  return Math.round(Math.min(0, Math.max(lowest, wanted))) || 0
}

export function heroFrame(image: Size, box: Size, [x, y]: readonly [number, number]): string {
  const scale = Math.max(box.width / image.width, box.height / image.height)
  return `${offset(image.width * scale, box.width, x, FACE_X)}px ${offset(image.height * scale, box.height, y, FACE_Y)}px`
}
