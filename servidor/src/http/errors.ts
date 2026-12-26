import type { ApiErrorBody, ApiErrorCode } from '../../../src/cloud/contract'

export const STATUS_OF: Readonly<Record<ApiErrorCode, number>> = {
  'sem-conta': 401,
  'sem-perfil': 404,
  idade: 403,
  termos: 400,
  'email-nao-confirmado': 403,
  lotado: 503,
  'texto-invalido': 400,
  'muitos-pedidos': 429,
  'nao-encontrado': 404,
  'sem-permissao': 403,
  conflito: 409,
  'grande-demais': 413,
  suspenso: 403,
  falha: 500,
}

export class ApiError extends Error {
  readonly code: ApiErrorCode

  constructor(code: ApiErrorCode) {
    super(code)
    this.name = 'ApiError'
    this.code = code
  }
}

export function errorReply(code: ApiErrorCode): Response {
  const body: ApiErrorBody = { erro: code }
  return Response.json(body, { status: STATUS_OF[code] })
}
