const SOUNDS = ['mudo', 'orgao'] as const

export type Sound = (typeof SOUNDS)[number]

export const SOUND_LABEL: Readonly<Record<Sound, string>> = {
  mudo: 'Sem som',
  orgao: 'Órgão ao fundo',
}

export const BACKGROUND = { file: '/sons/fundo.ogg', startS: 1, endS: 289 } as const

export function nextSound(current: Sound): Sound {
  return SOUNDS[(SOUNDS.indexOf(current) + 1) % SOUNDS.length]
}
