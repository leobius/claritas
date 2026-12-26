import { useEffect, useState } from 'react'
import { failureText } from '../../wall/failures'

interface Remote<T> {
  readonly value: T | undefined
  readonly failure: string
  readonly reload: () => void
  readonly update: (change: (value: T) => T) => void
}

interface State<T> {
  readonly value?: T
  readonly failure: string
}

export function useRemote<T>(load: () => Promise<T>): Remote<T> {
  const [{ value, failure }, setState] = useState<State<T>>({ failure: '' })
  const [attempt, setAttempt] = useState(0)
  useEffect(() => {
    let isCurrent = true
    load().then(
      (loaded) => isCurrent && setState({ value: loaded, failure: '' }),
      (error: unknown) => isCurrent && setState((current) => ({ ...current, failure: failureText(error, 'abrir') })),
    )
    return () => {
      isCurrent = false
    }
  }, [load, attempt])
  return {
    value,
    failure,
    reload: () => {
      setState((current) => ({ ...current, failure: '' }))
      setAttempt((count) => count + 1)
    },
    update: (change) => setState((current) => (current.value === undefined ? current : { ...current, value: change(current.value) })),
  }
}
