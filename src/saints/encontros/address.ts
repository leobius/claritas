import type { Address, TieSense } from './types'

const FEAST = 'festa' satisfies Address

export const TIE_LABEL: Readonly<Record<TieSense, string>> = {
  ajudou: 'Quem ajudou',
  recebeu: 'Quem recebeu a sua ajuda',
  juntos: 'Caminharam juntos',
  ligado: 'Outra vida ligada a esta',
}

export function prayInvite(address: Address): string {
  return address === FEAST ? 'Se quiser, reze' : `Se quiser, reze com ${address}`
}

const MET_PRONOUN: Readonly<Record<Exclude<Address, 'festa'>, string>> = { ele: 'o', ela: 'a', eles: 'os', elas: 'as' }

export function metLine(address: Address, day: string): string {
  return address === FEAST ? `Você leu esta história em ${day}.` : `Você ${MET_PRONOUN[address]} conheceu em ${day}.`
}

export function quoteLabel(address: Address): string {
  return address === FEAST ? 'Para guardar' : `Palavras d${address}`
}
