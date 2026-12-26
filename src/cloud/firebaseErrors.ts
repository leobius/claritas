import { CloudError, type CloudErrorCode } from './errors'

const CODES: Readonly<Record<string, CloudErrorCode>> = {
  'auth/invalid-email': 'email-invalido',
  'auth/missing-email': 'email-invalido',
  'auth/wrong-password': 'senha-errada',
  'auth/user-not-found': 'senha-errada',
  'auth/invalid-credential': 'senha-errada',
  'auth/invalid-login-credentials': 'senha-errada',
  'auth/email-already-in-use': 'email-em-uso',
  'auth/account-exists-with-different-credential': 'email-em-uso',
  'auth/weak-password': 'senha-fraca',
  'auth/requires-recent-login': 'login-antigo',
  'auth/network-request-failed': 'sem-rede',
  'auth/too-many-requests': 'muitos-pedidos',
  'auth/quota-exceeded': 'muitos-pedidos',
  'auth/user-disabled': 'suspenso',
  'auth/user-token-expired': 'sem-conta',
  'auth/popup-closed-by-user': 'cancelado',
  'auth/cancelled-popup-request': 'cancelado',
}

function partOf(error: unknown, key: 'code' | 'message'): string {
  if (typeof error !== 'object' || error === null || !(key in error)) return ''
  const value = (error as Readonly<Record<string, unknown>>)[key]
  return typeof value === 'string' ? value : ''
}

function codeFromMessage(message: string): CloudErrorCode {
  if (/no credentials? available/i.test(message)) return 'sem-google'
  return /cancel/i.test(message) ? 'cancelado' : 'falha'
}

export function toCloudError(error: unknown): CloudError {
  if (error instanceof CloudError) return error
  const code = CODES[partOf(error, 'code')] ?? codeFromMessage(partOf(error, 'message'))
  if (code === 'falha') console.error('Falha no login', error)
  return new CloudError(code, { cause: error })
}
