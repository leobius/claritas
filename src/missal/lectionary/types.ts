import type { SundayCycle } from '../types'

export interface MassReadings {
  readonly primeira?: string
  readonly salmo?: string
  readonly segunda?: string
  readonly evangelho: string
  readonly nota?: string
}

export type ByCycle<T> = Readonly<Record<SundayCycle, T>>

export type Sunday = readonly [primeira: string, salmo: string, segunda: string, evangelho: string]

export type Weekday = readonly [primeira: string, salmo: string, evangelho: string]

export type OrdinaryWeekday = readonly [
  primeiraAnoI: string,
  salmoAnoI: string,
  primeiraAnoII: string,
  salmoAnoII: string,
  evangelho: string,
]

export type Celebration = readonly [
  primeira: string,
  salmo: string,
  segunda: string,
  evangelho: string,
  nota?: string,
]

export type CycleOverrides = Readonly<
  Record<string, Partial<Record<SundayCycle, { readonly primeira?: string; readonly evangelho?: string }>>>
>
