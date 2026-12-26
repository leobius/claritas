import { NOVENA_APARECIDA } from './data/aparecida'
import { NOVENA_DIVINA_MISERICORDIA } from './data/divinaMisericordia'
import { NOVENA_ESPIRITO_SANTO } from './data/espiritoSanto'
import { NOVENA_GRACAS } from './data/gracas'
import { NOVENA_IMACULADA } from './data/imaculada'
import { NOVENA_NATAL } from './data/natal'
import { NOVENA_PERPETUO_SOCORRO } from './data/perpetuoSocorro'
import { NOVENA_SAGRADO_CORACAO } from './data/sagradoCoracao'
import { NOVENA_SANTA_RITA } from './data/santaRita'
import { NOVENA_SANTA_TERESINHA } from './data/santaTeresinha'
import { TREZENA_SANTO_ANTONIO } from './data/santoAntonio'
import { NOVENA_SAO_JOSE } from './data/saoJose'
import { NOVENA_SAO_JUDAS } from './data/saoJudas'
import type { Novena } from './types'

export const NOVENAS: readonly Novena[] = [
  NOVENA_APARECIDA,
  NOVENA_DIVINA_MISERICORDIA,
  NOVENA_ESPIRITO_SANTO,
  NOVENA_GRACAS,
  NOVENA_IMACULADA,
  NOVENA_NATAL,
  NOVENA_PERPETUO_SOCORRO,
  NOVENA_SAGRADO_CORACAO,
  NOVENA_SANTA_RITA,
  NOVENA_SANTA_TERESINHA,
  TREZENA_SANTO_ANTONIO,
  NOVENA_SAO_JOSE,
  NOVENA_SAO_JUDAS,
]

export function novenaById(id: string): Novena | undefined {
  return NOVENAS.find((novena) => novena.id === id)
}

export function novenaOfSaint(saintId: string): Novena | undefined {
  return NOVENAS.find(({ santos }) => santos?.includes(saintId))
}
