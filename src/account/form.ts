import { ageOn, isOldEnough } from '../cloud/age'
import { LIMITS } from '../cloud/contract'
import { cleanName } from '../storage/preferences'
import { FIELD_ERRORS, PASSWORD_MIN } from './texts'

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function emailError(email: string): string {
  return EMAIL.test(email.trim()) ? '' : FIELD_ERRORS.email
}

export function newPasswordError(password: string): string {
  return [...password].length >= PASSWORD_MIN ? '' : FIELD_ERRORS.senhaCurta
}

export function nameError(name: string): string {
  return [...cleanName(name)].length >= LIMITS.nome.min ? '' : FIELD_ERRORS.nome
}

export interface BirthParts {
  readonly dia: string
  readonly mes: string
  readonly ano: string
}

export function birthKey({ dia, mes, ano }: BirthParts): string {
  return `${ano.trim()}-${mes.trim().padStart(2, '0')}-${dia.trim().padStart(2, '0')}`
}

export type BirthCheck = 'ok' | 'invalida' | 'cedo'

export function checkBirth(birth: string, today: string): BirthCheck {
  if (ageOn(birth, today) === null) return 'invalida'
  return isOldEnough(birth, today) ? 'ok' : 'cedo'
}
