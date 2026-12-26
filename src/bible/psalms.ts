interface Match {
  readonly upTo: number
  readonly other: (psalm: number) => string | undefined
}

const oneMore = (psalm: number) => `Salmo ${psalm + 1}`

const MATCHES: readonly Match[] = [
  { upTo: 8, other: () => undefined },
  { upTo: 9, other: () => 'Salmos 9 e 10' },
  { upTo: 112, other: oneMore },
  { upTo: 113, other: () => 'Salmos 114 e 115' },
  { upTo: 114, other: () => 'Salmo 116, do versículo 1 ao 9' },
  { upTo: 115, other: () => 'Salmo 116, do versículo 10 ao 19' },
  { upTo: 145, other: oneMore },
  { upTo: 146, other: () => 'Salmo 147, do versículo 1 ao 11' },
  { upTo: 147, other: () => 'Salmo 147, do versículo 12 ao 20' },
]

export function otherPsalmNumber(psalm: number): string | undefined {
  return MATCHES.find(({ upTo }) => psalm <= upTo)?.other(psalm)
}
