import { LIMITS } from '../cloud/contract'
import { READY_ANSWERS, READY_COMMENTS } from './texts'

const READY: readonly string[] = [...READY_COMMENTS, ...READY_ANSWERS]

const NEAR_THE_END = 60

export function cleanDraft(raw: string): string {
  return raw
    .replace(/[^\S\n]+/g, ' ')
    .replace(/ ?\n ?/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
}

function sizeOf(text: string): number {
  return [...text].length
}

export function canPublish(raw: string): boolean {
  const size = sizeOf(cleanDraft(raw))
  return size >= LIMITS.intencao.min && size <= LIMITS.intencao.max
}

export function canComment(raw: string): boolean {
  const size = sizeOf(cleanDraft(raw))
  return size >= LIMITS.comentario.min && size <= LIMITS.comentario.max
}

export function roomLeft(raw: string, max: number): string {
  const left = max - sizeOf(raw)
  if (left > NEAR_THE_END) return ''
  if (left <= 0) return 'Não cabe mais nada'
  return left === 1 ? 'Cabe mais 1 letra' : `Cabem mais ${left} letras`
}

export function withReadyComment(raw: string, ready: string): string {
  const text = raw.trim()
  return text === '' || READY.includes(text) ? ready : `${text} ${ready}`
}
