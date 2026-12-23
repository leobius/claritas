import type { MomentId } from '../storage/routine'

export interface ReminderDate {
  readonly ano: number
  readonly mes: number
  readonly dia: number
}

export interface Reminder {
  readonly id: number
  readonly canal: 'missa' | 'rotina'
  readonly titulo: string
  readonly texto: string
  readonly hora: number
  readonly minuto: number
  readonly dia?: number
  readonly data?: ReminderDate
  readonly abre: MomentId | 'missa'
}
