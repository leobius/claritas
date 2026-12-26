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
import { SAINTS_EXTRA_JANEIRO } from './data/extra-janeiro'
import { SAINTS_EXTRA_FEVEREIRO } from './data/extra-fevereiro'
import { SAINTS_EXTRA_MARCO } from './data/extra-marco'
import { SAINTS_EXTRA_ABRIL } from './data/extra-abril'
import { SAINTS_EXTRA_MAIO } from './data/extra-maio'
import { SAINTS_EXTRA_JUNHO } from './data/extra-junho'
import { SAINTS_EXTRA_JULHO } from './data/extra-julho'
import { SAINTS_EXTRA_AGOSTO } from './data/extra-agosto'
import { SAINTS_EXTRA_SETEMBRO } from './data/extra-setembro'
import { SAINTS_EXTRA_OUTUBRO } from './data/extra-outubro'
import { SAINTS_EXTRA_NOVEMBRO } from './data/extra-novembro'
import { SAINTS_EXTRA_DEZEMBRO } from './data/extra-dezembro'
import { SAINTS_DEVOCAO_JAN_ABR } from './data/devocao-jan-abr'
import { SAINTS_DEVOCAO_MAI_AGO } from './data/devocao-mai-ago'
import { SAINTS_DEVOCAO_SET_DEZ } from './data/devocao-set-dez'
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
  ...SAINTS_EXTRA_JANEIRO,
  ...SAINTS_EXTRA_FEVEREIRO,
  ...SAINTS_EXTRA_MARCO,
  ...SAINTS_EXTRA_ABRIL,
  ...SAINTS_EXTRA_MAIO,
  ...SAINTS_EXTRA_JUNHO,
  ...SAINTS_EXTRA_JULHO,
  ...SAINTS_EXTRA_AGOSTO,
  ...SAINTS_EXTRA_SETEMBRO,
  ...SAINTS_EXTRA_OUTUBRO,
  ...SAINTS_EXTRA_NOVEMBRO,
  ...SAINTS_EXTRA_DEZEMBRO,
  ...SAINTS_DEVOCAO_JAN_ABR,
  ...SAINTS_DEVOCAO_MAI_AGO,
  ...SAINTS_DEVOCAO_SET_DEZ,
]

const BY_CELEBRATION = new Map(SAINTS.flatMap((saint) => saint.celebrationIds.map((id) => [id, saint] as const)))

export function saintForCelebration(celebrationId: string | undefined): Saint | undefined {
  return celebrationId ? BY_CELEBRATION.get(celebrationId) : undefined
}

export function saintNamed(name: string): Saint | undefined {
  return SAINTS.find(({ nome }) => nome === name)
}

export function saintById(id: string): Saint | undefined {
  return SAINTS.find((saint) => saint.id === id)
}
