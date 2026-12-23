export interface Look {
  readonly colors?: Readonly<Record<string, string>>
  readonly without?: readonly string[]
}

const MAN = { shirt: '#3f5476', cuffs: '#4d6388', collar: '#f4f1ea', trousers: '#3b3a40', shoes: '#3a281c', skin: '#d9a982', hair: '#3b2a1d', lips: '#a8615a' } as const
const WOMAN = { blouse: '#9a5a55', cuffs: '#7f4642', skirt: '#4f5d78', skin: '#e3b894', hair: '#5a3a24', lips: '#b0605b', veil: '#f4efe4' } as const
const PRIEST = { stole: '#4f7a3a', skin: '#e0b092', hair: '#6d635b', lenses: '#c3c8cc', temples: '#26262c', cassock: '#2a272d' } as const

const man = (shirt: string, cuffs: string, trousers: string, skin: string, hair: string, lips: string = MAN.lips): Look => ({
  colors: { [MAN.shirt]: shirt, [MAN.cuffs]: cuffs, [MAN.trousers]: trousers, [MAN.skin]: skin, [MAN.hair]: hair, [MAN.lips]: lips },
})

const woman = (blouse: string, cuffs: string, skirt: string, skin: string, hair: string, veil?: string, lips: string = WOMAN.lips): Look => ({
  colors: { [WOMAN.blouse]: blouse, [WOMAN.cuffs]: cuffs, [WOMAN.skirt]: skirt, [WOMAN.skin]: skin, [WOMAN.hair]: hair, [WOMAN.lips]: lips, ...(veil ? { [WOMAN.veil]: veil } : {}) },
  ...(veil ? {} : { without: [WOMAN.veil] }),
})

export const SERVER_LOOK: Look = {
  colors: { [PRIEST.skin]: '#c08a63', [PRIEST.hair]: '#231a15', [PRIEST.cassock]: '#efe8db' },
  without: [PRIEST.stole, PRIEST.lenses, PRIEST.temples],
}

export const PEOPLE = {
  neta: woman('#d9a441', '#c8923a', '#7a4a3a', '#a86f4c', '#2a1c16', undefined, '#8e4c45'),
  avo: man('#e9e2d2', '#ddd4c1', '#5a5148', '#e3b697', '#cfcac2'),
  mae: woman('#5f8a86', '#527a76', '#e6dccb', '#c98f6b', '#33221a', '#f6f1e6'),
  jovem: man('#b5563f', '#a34c37', '#2f3b52', '#8a5a3f', '#1c1512', '#7a453d'),
  estudante: woman('#f0e6d8', '#e4d8c6', '#8c3f4d', '#f0c8aa', '#8a5a30'),
  senhora: woman('#6a5480', '#5d4a70', '#3a3440', '#e6bb9c', '#b9b2ab', '#2f2a33'),
  pai: man('#6f8f5a', '#64814f', '#4a4038', '#c48a62', '#2b1e17'),
  amigo: man('#f3efe6', '#e6e0d3', '#39506e', '#5f3b2a', '#17110f', '#6b3c36'),
  irma: woman('#c9656a', '#b8595e', '#41506b', '#d9a37c', '#4a2c1c'),
  confessor: { colors: { [PRIEST.cassock]: '#efe8db' } },
  leitora: woman('#2f5d73', '#284f62', '#d9cdb8', '#d7a27c', '#3a2519'),
} as const satisfies Readonly<Record<string, Look>>

export type PersonName = keyof typeof PEOPLE
