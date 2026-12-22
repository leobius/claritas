export type LiturgicalColor = 'verde' | 'roxo' | 'rosa' | 'branco' | 'vermelho' | 'preto'

export type Season = 'advento' | 'natal' | 'comum' | 'quaresma' | 'triduo' | 'pascoa'

export type Rank = 'solenidade' | 'festa' | 'memoria' | 'memoria-facultativa' | 'devocao'

export type CelebrationKind = 'senhor' | 'maria' | 'martir' | 'santo' | 'anjos' | 'finados' | 'tempo'

export interface Celebration {
  readonly id: string
  readonly name: string
  readonly rank: Rank
  readonly color: LiturgicalColor
  readonly kind: CelebrationKind
  readonly precedence?: number
}

export interface LiturgicalDay {
  readonly key: string
  readonly date: Date
  readonly season: Season
  readonly week: number
  readonly color: LiturgicalColor
  readonly title: string
  readonly celebration?: Celebration
  readonly commemorations: readonly Celebration[]
  readonly devotions: readonly Celebration[]
  readonly isSunday: boolean
}
