const NINE = 9
const LONGER: Readonly<Record<string, number>> = { 'trezena-santo-antonio': 13 }

export function novenaLength(id: string): number {
  return LONGER[id] ?? NINE
}

export function novenaKind(id: string): string {
  return novenaLength(id) === NINE ? 'novena' : 'trezena'
}

export function novenaDays(id: string): string {
  return novenaLength(id) === NINE ? 'nove dias' : 'treze dias'
}
