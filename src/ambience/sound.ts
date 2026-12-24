import type { AmbiencePlan } from './plans'

export const SOUNDS = ['mudo', 'velas', 'canto'] as const

export type Sound = (typeof SOUNDS)[number]

export const SOUND_LABEL: Readonly<Record<Sound, string>> = {
  mudo: 'Sem som',
  velas: 'Velas e silêncio da Igreja',
  canto: 'Com canto gregoriano',
}

export const ROOM_FILE = '/sons/igreja-velas.ogg'

export const ROOM_PLAN: AmbiencePlan = { fundo: ['igreja-velas'] }

export function nextSound(current: Sound): Sound {
  return SOUNDS[(SOUNDS.indexOf(current) + 1) % SOUNDS.length]
}
