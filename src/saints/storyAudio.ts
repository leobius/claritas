import { AUDIO_BASE } from '../chants/source'
import type { Track } from '../chants/types'
import type { Saint } from './types'

type Seconds = Readonly<Record<string, number>>

export interface Stories {
  readonly noApp: Seconds
  readonly naInternet: Seconds
}

const SAINT_STORY = 'História do santo'

export const STORIES: Stories = {
  noApp: {
    'santo-estevao': 147,
    'santos-inocentes': 151,
    'santa-maria-mae-de-deus': 134,
    'basilio-e-gregorio': 198,
    'sao-raimundo-de-penyafort': 168,
    'santo-hilario': 155,
    'santo-amaro': 135,
    'sao-sebastiao': 118,
    'santa-ines': 94,
  },
  naInternet: {},
}

export const RECORDED_STORIES: readonly string[] = Object.keys({ ...STORIES.noApp, ...STORIES.naInternet })

export function storyTrack({ id, nome, dataFesta }: Saint, base: string = AUDIO_BASE, { noApp, naInternet }: Stories = STORIES): Track | undefined {
  const isOnline = noApp[id] === undefined
  const duracao = isOnline ? naInternet[id] : noApp[id]
  if (duracao === undefined || (isOnline && !base)) return undefined
  return {
    slug: `historia-${id}`,
    titulo: nome,
    tema: dataFesta,
    arquivo: `/historias/${id}.ogg`,
    interprete: 'Voz sintética',
    genero: SAINT_STORY,
    duracao,
    falada: true,
    naInternet: isOnline,
  }
}

export function minutesOf({ duracao }: Track): string {
  return `${Math.max(1, Math.round(duracao / 60))} min`
}
