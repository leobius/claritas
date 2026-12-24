export interface NovenaInvite {
  readonly tipo: 'novena'
  readonly novena: string
  readonly inicio: string
  readonly de: string
}

export interface RosaryInvite {
  readonly tipo: 'terco'
  readonly dia: string
  readonly hora: string
  readonly de: string
}

export interface PrayerRequest {
  readonly tipo: 'pedido'
  readonly motivo: string
  readonly de: string
}

export interface MassInvite {
  readonly tipo: 'missa'
  readonly igreja: string
  readonly dia: string
  readonly hora: string
  readonly de: string
}

export interface LivingRosaryInvite {
  readonly tipo: 'rosario'
  readonly grupo: string
  readonly lugar: number
  readonly de: string
}

export type Gathering = LivingRosaryInvite | NovenaInvite | RosaryInvite | PrayerRequest | MassInvite
