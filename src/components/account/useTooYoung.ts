import { useState } from 'react'
import { useCloud } from '../../cloud/client'

export function useTooYoung(): boolean {
  const { session } = useCloud()
  const [isTooYoung, setIsTooYoung] = useState(false)
  if (session.deletion === 'idade' && !isTooYoung) setIsTooYoung(true)
  return isTooYoung
}
