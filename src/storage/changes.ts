type Listener = () => void

interface Signal {
  readonly send: () => void
  readonly listen: (listener: Listener) => () => void
}

function signal(): Signal {
  const listeners = new Set<Listener>()
  return {
    send: () => listeners.forEach((listener) => listener()),
    listen: (listener) => {
      listeners.add(listener)
      return () => void listeners.delete(listener)
    },
  }
}

const unsaved = new Set<symbol>()

export function trackUnsaved(): () => void {
  const mark = Symbol('por guardar')
  unsaved.add(mark)
  return () => void unsaved.delete(mark)
}

export function hasUnsaved(): boolean {
  return unsaved.size > 0
}

export const storedChanges = signal()

export const storedReplacements = signal()
