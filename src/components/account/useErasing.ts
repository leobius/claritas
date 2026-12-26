import { useState } from 'react'
import { useCloud, type SignInAgain } from '../../cloud/client'
import type { CloudErrorCode } from '../../cloud/errors'
import { useAccountTask, type Failure } from './useAccountTask'

export interface Erasing {
  readonly isBusy: boolean
  readonly failure: Failure | null
  readonly mustEnter: boolean
  readonly erase: (again?: SignInAgain) => Promise<CloudErrorCode | null>
}

export function wrongAccountText(failure: Failure | null): string {
  return failure?.code === 'outra-pessoa' ? failure.text : ''
}

export function useErasing(): Erasing {
  const { account, session } = useCloud()
  const { isBusy, failure, clear, run } = useAccountTask()
  const [mustEnter, setMustEnter] = useState(false)
  const isInside = session.status !== 'fora'
  const [wasInside, setWasInside] = useState(isInside)
  if (isInside !== wasInside) {
    setWasInside(isInside)
    setMustEnter(false)
    if (isInside) clear()
  }

  const erase = async (again?: SignInAgain) => {
    const code = await run(() => account.deleteAccount(again))
    if (code === 'login-antigo') setMustEnter(true)
    return code
  }

  return { isBusy, failure: failure?.code === 'login-antigo' ? null : failure, mustEnter, erase }
}
