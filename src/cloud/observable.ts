export interface Observable<T> {
  readonly read: () => T
  readonly subscribe: (listener: () => void) => () => void
}

export interface Source<T> extends Observable<T> {
  readonly set: (value: T) => void
}

export function observable<T>(initial: T): Source<T> {
  let value = initial
  const listeners = new Set<() => void>()
  return {
    read: () => value,
    subscribe: (listener) => {
      listeners.add(listener)
      return () => void listeners.delete(listener)
    },
    set: (next) => {
      if (Object.is(next, value)) return
      value = next
      listeners.forEach((listener) => listener())
    },
  }
}
