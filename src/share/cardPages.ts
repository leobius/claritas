export interface Piece {
  readonly height: number
  readonly gapBefore: number
  readonly keepsNext?: boolean
}

type Pages<T> = readonly (readonly T[])[]

const EVEN_STEPS = 20

export function heightOf(page: readonly Piece[]): number {
  return page.reduce((sum, piece, index) => sum + piece.height + (index === 0 ? 0 : piece.gapBefore), 0)
}

function groupsOf<T extends Piece>(pieces: readonly T[]): Pages<T> {
  return pieces.reduce<Pages<T>>((groups, piece, index) => {
    if (!pieces[index - 1]?.keepsNext) return [...groups, [piece]]
    return [...groups.slice(0, -1), [...groups[groups.length - 1], piece]]
  }, [])
}

function fill<T extends Piece>(groups: Pages<T>, firstRoom: number, room: number): Pages<T> {
  return groups.reduce<Pages<T>>((pages, group) => {
    const last = pages[pages.length - 1]
    if (last === undefined) return [group]
    const together = [...last, ...group]
    const limit = pages.length === 1 ? firstRoom : room
    return heightOf(together) <= limit ? [...pages.slice(0, -1), together] : [...pages, group]
  }, [])
}

export function paginate<T extends Piece>(pieces: readonly T[], firstRoom: number, room: number): Pages<T> {
  const groups = groupsOf(pieces)
  const full = fill(groups, firstRoom, room)
  const evenRooms = Array.from({ length: EVEN_STEPS }, (_, index) => (room * (index + 1)) / EVEN_STEPS)
  const tries = evenRooms.map((limit) => fill(groups, firstRoom, limit))
  return tries.find((pages) => pages.length === full.length && pages.slice(1).every((page) => heightOf(page) <= room)) ?? full
}

export interface Layout<T> {
  readonly pages: Pages<T>
  readonly fits: boolean
}

export function layOut<T extends Piece>(pieces: readonly T[], firstRoom: number, room: number): Layout<T> {
  const pages = paginate(pieces, firstRoom, room)
  return { pages, fits: pages.every((page, index) => heightOf(page) <= (index === 0 ? firstRoom : room)) }
}

export function fewestPages<T>(layouts: readonly Layout<T>[]): Pages<T> | undefined {
  const fitting = layouts.filter((layout) => layout.fits)
  if (fitting.length === 0) return undefined
  return fitting.reduce((best, next) => (next.pages.length < best.pages.length ? next : best)).pages
}
