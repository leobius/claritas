import { EMPTY_WALL, type WallState } from './state'

interface Kept {
  readonly owner: string
  readonly wall: WallState
  readonly notice: string
  readonly toComment: string | null
}

type Listener = () => void

export interface WallStore {
  readonly read: () => Kept
  readonly subscribe: (listener: Listener) => () => void
  readonly enter: (owner: string) => void
  readonly change: (owner: string, update: (wall: WallState) => WallState) => void
  readonly tell: (notice: string) => void
  readonly wishToComment: (id: string | null) => void
}

const START: Kept = { owner: '', wall: EMPTY_WALL, notice: '', toComment: null }

export function createWallStore(): WallStore {
  let kept = START
  const listeners = new Set<Listener>()
  const set = (next: Kept) => {
    if (next === kept) return
    kept = next
    listeners.forEach((listener) => listener())
  }
  return {
    read: () => kept,
    subscribe: (listener) => {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },
    enter: (owner) => set(kept.owner === owner ? kept : { ...START, owner }),
    change: (owner, update) => {
      const wall = kept.owner === owner ? update(kept.wall) : kept.wall
      set(wall === kept.wall ? kept : { ...kept, wall })
    },
    tell: (notice) => set({ ...kept, notice }),
    wishToComment: (toComment) => set({ ...kept, toComment }),
  }
}

export const wallStore = createWallStore()
