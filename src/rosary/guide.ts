import type { AmbiencePlan } from '../ambience/plans'
import type { ArtImage } from '../content/images'
import type { CordBead } from './cord'
import type { Line } from './script'

export interface ReadingGuide {
  readonly linhas: readonly Line[]
  readonly total: number
  readonly cord: readonly CordBead[]
  readonly ambience: AmbiencePlan
  readonly titleOf: (step: number) => string
  readonly placeOf: (step: number) => string
  readonly partOf: (step: number) => number
  readonly artOf: (step: number) => ArtImage | undefined
  readonly isGlory: (step: number) => boolean
  readonly isTurn: (step: number) => boolean
}
