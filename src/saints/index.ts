import { GUADALUPE } from './data/guadalupe'
import { SAINTS_JANEIRO } from './data/janeiro'
import { SAINTS_FEVEREIRO } from './data/fevereiro'
import { SAINTS_MARCO } from './data/marco'
import { SAINTS_ABRIL } from './data/abril'
import { SAINTS_MAIO } from './data/maio'
import { SAINTS_JUNHO } from './data/junho'
import { SAINTS_JULHO } from './data/julho'
import { SAINTS_AGOSTO } from './data/agosto'
import { SAINTS_SETEMBRO } from './data/setembro'
import { SAINTS_OUTUBRO } from './data/outubro'
import { SAINTS_NOVEMBRO } from './data/novembro'
import { SAINTS_DEZEMBRO } from './data/dezembro'
import type { Saint } from './types'

export const SAINTS: readonly Saint[] = [
  ...SAINTS_JANEIRO,
  ...SAINTS_FEVEREIRO,
  ...SAINTS_MARCO,
  ...SAINTS_ABRIL,
  ...SAINTS_MAIO,
  ...SAINTS_JUNHO,
  ...SAINTS_JULHO,
  ...SAINTS_AGOSTO,
  ...SAINTS_SETEMBRO,
  ...SAINTS_OUTUBRO,
  ...SAINTS_NOVEMBRO,
  GUADALUPE,
  ...SAINTS_DEZEMBRO,
]

const BY_CELEBRATION = new Map(SAINTS.flatMap((saint) => saint.celebrationIds.map((id) => [id, saint] as const)))

export function saintForCelebration(celebrationId: string | undefined): Saint | undefined {
  return celebrationId ? BY_CELEBRATION.get(celebrationId) : undefined
}

export function saintById(id: string): Saint | undefined {
  return SAINTS.find((saint) => saint.id === id)
}
