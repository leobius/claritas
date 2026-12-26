import { useEffect, useRef, useState, type RefObject } from 'react'
import type { Failure } from './useAccountTask'

interface ErrorFocus {
  readonly form: RefObject<HTMLFormElement | null>
  readonly seekError: () => void
}

export function useErrorFocus(failure: Failure | null): ErrorFocus {
  const form = useRef<HTMLFormElement>(null)
  const [tries, setTries] = useState(0)
  const answered = useRef({ tries, failure })

  useEffect(() => {
    const isNew = tries !== answered.current.tries || (failure !== null && failure !== answered.current.failure)
    answered.current = { tries, failure }
    if (isNew) form.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus()
  }, [tries, failure])

  return { form, seekError: () => setTries((count) => count + 1) }
}
