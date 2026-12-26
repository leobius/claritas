export type Listen = (listener: () => void) => () => void

export interface Store<T> {
  readonly get: () => T
  readonly set: (value: T) => void
  readonly listen: Listen
}

export function createStore<T>(initial: T): Store<T> {
  const listeners = new Set<() => void>()
  let value = initial
  return {
    get: () => value,
    set: (next) => {
      value = next
      listeners.forEach((listener) => listener())
    },
    listen: (listener) => {
      listeners.add(listener)
      return () => {
        listeners.delete(listener)
      }
    },
  }
}
