import type { Track } from './types'

export type Failure = 'arquivo' | 'sem-internet' | 'sem-resposta'

export const FAILURE_TEXT: Readonly<Record<Failure, string>> = {
  arquivo: 'Não tocou. Tente de novo.',
  'sem-internet': 'Sem internet. Tente de novo.',
  'sem-resposta': 'Não carregou. Tente de novo.',
}

export function failureOf({ naInternet }: Track, isOnline: boolean): Failure {
  if (!naInternet) return 'arquivo'
  return isOnline ? 'sem-resposta' : 'sem-internet'
}
