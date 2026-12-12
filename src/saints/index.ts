import { GUADALUPE } from './data/guadalupe'
import type { Saint } from './types'

export const SAINTS: readonly Saint[] = [GUADALUPE]

const BY_CELEBRATION = new Map(SAINTS.flatMap((saint) => saint.celebrationIds.map((id) => [id, saint] as const)))

export function saintForCelebration(celebrationId: string | undefined): Saint | undefined {
  return celebrationId ? BY_CELEBRATION.get(celebrationId) : undefined
}

export function saintById(id: string): Saint | undefined {
  return SAINTS.find((saint) => saint.id === id)
}
