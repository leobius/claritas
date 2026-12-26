import { useRef, useState } from 'react'
import { accountFailure } from '../../account/texts'
import { cloudErrorCode, type CloudErrorCode } from '../../cloud/errors'

export interface Failure {
  readonly code: CloudErrorCode
  readonly text: string
}

export const ON_EMAIL: readonly CloudErrorCode[] = ['email-invalido', 'email-em-uso']
export const ON_PASSWORD: readonly CloudErrorCode[] = ['senha-errada', 'senha-fraca']

export function isFieldFailure(failure: Failure | null): boolean {
  return failure !== null && [...ON_EMAIL, ...ON_PASSWORD].includes(failure.code)
}

interface AccountTask {
  readonly isBusy: boolean
  readonly failure: Failure | null
  readonly clear: () => void
  readonly run: (task: () => Promise<void>) => Promise<CloudErrorCode | null>
}

export function useAccountTask(): AccountTask {
  const [isBusy, setIsBusy] = useState(false)
  const [failure, setFailure] = useState<Failure | null>(null)
  const isRunning = useRef(false)

  const run = async (task: () => Promise<void>): Promise<CloudErrorCode | null> => {
    if (isRunning.current) return 'cancelado'
    isRunning.current = true
    setIsBusy(true)
    setFailure(null)
    try {
      await task()
      return null
    } catch (error) {
      const code = cloudErrorCode(error)
      const text = accountFailure(error)
      if (text) setFailure({ code, text })
      return code
    } finally {
      isRunning.current = false
      setIsBusy(false)
    }
  }

  return { isBusy, failure, clear: () => setFailure(null), run }
}
