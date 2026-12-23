import type { EncounterCover } from '../saints/encontros/types'
import type { Saint } from '../saints/types'
import { APP_INVITE, PLAY_STORE_URL } from './appLinks'

export function shareMessage(): string {
  return APP_INVITE
}

export function saintMessage(saint: Pick<Saint, 'nome'>, cover: Pick<EncounterCover, 'gancho' | 'virada'>): string {
  return `${saint.nome}\n\n${cover.gancho}\n\n${cover.virada}\n\nLi na Claritas: ${PLAY_STORE_URL}`
}
