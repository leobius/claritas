import { hourLabel } from '../parish/reminders'
import type { MomentId, MomentSetting } from '../storage/routine'

export const MOMENT_LABELS: Readonly<Record<MomentId, { readonly titulo: string; readonly texto: string }>> = {
  manha: { titulo: 'Ao acordar', texto: 'Entregar o dia a Deus' },
  angelus: { titulo: 'Angelus', texto: 'Um minuto com Nossa Senhora' },
  terco: { titulo: 'Terço', texto: 'De manhã ou antes de dormir' },
  noite: { titulo: 'Antes de dormir', texto: 'Agradecer, pedir perdão, descansar' },
}

const WEEK = 7

export function momentDetail(id: MomentId, { ligado, hora, dias }: MomentSetting): string {
  if (!ligado) return MOMENT_LABELS[id].texto
  return `${dias.length === WEEK ? 'Todo dia' : 'Nos dias marcados'}, às ${hourLabel(hora)}`
}
