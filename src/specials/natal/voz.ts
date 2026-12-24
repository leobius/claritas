import { BENCAO_DA_CEIA, LUCAS_2, ORACAO_DO_MENINO, ORACAO_PELOS_AUSENTES } from './textos'

/** O que foi gravado para a ceia: nome do trecho e texto dito. */
export const GRAVACOES_DO_NATAL: Readonly<Record<string, string>> = {
  ...Object.fromEntries(LUCAS_2.map((texto, index) => [`lucas-2-${index + 1}`, texto])),
  'ceia-menino-ela': ORACAO_DO_MENINO,
  'ceia-ausentes': ORACAO_PELOS_AUSENTES,
  'ceia-bencao': BENCAO_DA_CEIA,
}
