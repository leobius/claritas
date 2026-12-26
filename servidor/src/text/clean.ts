import { ApiError } from '../http/errors'
import { hasContact } from './contacts'

interface Size {
  readonly min: number
  readonly max: number
}

const LINE_ENDS = /\r\n?|[\v\f\u0085\u2028\u2029]/gu
const SPACES = /[^\S\n\uFEFF]+/gu
const LOOSE_JOINERS = /(?<![\p{Extended_Pictographic}\p{Emoji_Modifier}\uFE0F])\u200D|\u200D(?!\p{Extended_Pictographic})/gu
const INVISIBLE = /(?!\n)\p{Cc}|(?!\u200D)\p{Cf}|\p{Co}|\p{Cs}|[\u034F\u115F\u1160\u2800\u3164\uFFA0]/gu
const PILED_MARKS = /(\p{M}{2})\p{M}+/gu
const LINE_BREAKS = /\s*\n\s*/gu

export function tidy(raw: string): string {
  return raw
    .normalize('NFC')
    .replace(LINE_ENDS, '\n')
    .replace(SPACES, ' ')
    .replace(LOOSE_JOINERS, '')
    .replace(INVISIBLE, '')
    .replace(PILED_MARKS, '$1')
    .replace(/ {2,}/gu, ' ')
    .replace(LINE_BREAKS, '\n')
    .trim()
}

function lengthOf(text: string): number {
  return [...text].length
}

export function publicText(value: unknown, size: Size): string {
  if (typeof value !== 'string') throw new ApiError('texto-invalido')
  const text = tidy(value)
  const length = lengthOf(text)
  const isValid = length >= size.min && length <= size.max && /\p{L}/u.test(text) && !hasContact(text)
  if (!isValid) throw new ApiError('texto-invalido')
  return text
}

export function publicName(value: unknown, size: Size): string {
  return publicText(typeof value === 'string' ? value.replace(/\s+/gu, ' ') : value, size)
}

export function optionalNote(value: unknown, max: number): string | null {
  if (value === undefined || value === null) return null
  if (typeof value !== 'string') throw new ApiError('texto-invalido')
  const text = tidy(value)
  if (lengthOf(text) > max) throw new ApiError('texto-invalido')
  return text || null
}
