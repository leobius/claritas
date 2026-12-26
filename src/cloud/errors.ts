import type { ApiErrorCode } from './contract'

const API_ERRORS: readonly ApiErrorCode[] = [
  'sem-conta', 'sem-perfil', 'idade', 'termos', 'email-nao-confirmado', 'lotado', 'texto-invalido', 'muitos-pedidos', 'nao-encontrado', 'sem-permissao', 'conflito', 'grande-demais', 'suspenso', 'falha',
]

export type AuthErrorCode = 'email-invalido' | 'senha-errada' | 'email-em-uso' | 'senha-fraca' | 'login-antigo' | 'outra-pessoa' | 'recem-apagada' | 'sem-google' | 'cancelado'

export type CloudErrorCode = ApiErrorCode | AuthErrorCode | 'sem-rede'

export class CloudError extends Error {
  readonly code: CloudErrorCode

  constructor(code: CloudErrorCode, options?: ErrorOptions) {
    super(code, options)
    this.name = 'CloudError'
    this.code = code
  }
}

export function cloudErrorCode(error: unknown): CloudErrorCode {
  return error instanceof CloudError ? error.code : 'falha'
}

export function apiErrorCode(raw: unknown): ApiErrorCode {
  return API_ERRORS.find((code) => code === raw) ?? 'falha'
}
