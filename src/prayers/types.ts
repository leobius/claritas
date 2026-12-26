import type { Milestone } from '../content/milestone'

export type PrayerCategory = 'basicas' | 'marianas' | 'momentos' | 'santos' | 'salmos' | 'novenas'

export interface Prayer {
  readonly id: string
  readonly titulo: string
  readonly categoria: PrayerCategory
  readonly resumo: string
  readonly quando: string
  readonly porque: string
  readonly marcos?: readonly Milestone[]
  readonly comoRezar: readonly string[]
  readonly texto: readonly string[]
  readonly latim?: readonly string[]
  readonly fonte: string
}

export interface GuideSection {
  readonly id: string
  readonly titulo: string
  readonly paragrafos: readonly string[]
}

export interface RosaryMystery {
  readonly titulo: string
  readonly meditacao: string
  readonly referencia: string
}

export interface RosaryMysterySet {
  readonly id: 'gozosos' | 'luminosos' | 'dolorosos' | 'gloriosos'
  readonly nome: string
  readonly dias: readonly number[]
  readonly misterios: readonly RosaryMystery[]
}
