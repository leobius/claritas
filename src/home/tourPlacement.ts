export const TOUR_PAD = 8
const PAD = TOUR_PAD
const EDGE = 16

interface Box {
  readonly top: number
  readonly bottom: number
}

export function placeCard(box: Box | null, cardHeight: number, viewHeight: number): { top?: number; bottom?: number } {
  if (!box || box.top >= viewHeight || box.bottom <= 0) return { bottom: EDGE }
  const below = viewHeight - box.bottom - PAD * 2 - EDGE
  const above = box.top - PAD * 2 - EDGE
  if (below >= cardHeight && below >= above) return { top: box.bottom + PAD * 2 }
  if (above >= cardHeight) return { bottom: viewHeight - box.top + PAD * 2 }
  if (below >= cardHeight) return { top: box.bottom + PAD * 2 }
  return { bottom: EDGE }
}
