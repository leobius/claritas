import { describe, expect, it } from 'vitest'
import type { Parish } from '../storage/parish'
import { copyProblems } from '../text/copyCheck'
import { hourLabel, massesOn, massLabel, REMINDER_IDS, remindersFor } from './reminders'
import { applyReminders } from './schedule'

const PARISH: Parish = { nome: 'São José', missas: [{ dia: 0, hora: '07:00' }, { dia: 0, hora: '19:30' }], lembrar: true, anotacoes: '' }

function fakeNotifier(display: 'granted' | 'denied') {
  const calls: string[] = []
  const scheduled: unknown[] = []
  const permission = async () => ({ display })
  return {
    calls,
    scheduled,
    notifier: {
      checkPermissions: permission,
      requestPermissions: permission,
      createChannel: async () => void calls.push('canal'),
      cancel: async ({ notifications }: { notifications: readonly { id: number }[] }) => void calls.push(`cancela ${notifications.length}`),
      schedule: async (options: { notifications: readonly unknown[] }) => {
        calls.push(`marca ${options.notifications.length}`)
        scheduled.push(...options.notifications)
        return { notifications: [] }
      },
    },
  }
}

describe('lembrete da Missa', () => {
  it('escreve a hora como se fala', () => {
    expect([hourLabel('07:00'), hourLabel('19:30')]).toEqual(['7h', '19h30'])
    expect(massLabel(PARISH.missas[1])).toBe('Domingo, às 19h30')
  })

  it('avisa duas horas antes, e na noite anterior se a Missa for cedo', () => {
    const [early, evening] = remindersFor(PARISH)
    expect(early).toMatchObject({ dia: 6, hora: 20, minuto: 0, titulo: 'Amanhã tem Missa, às 7h' })
    expect(evening).toMatchObject({ dia: 0, hora: 17, minuto: 30, titulo: 'Hoje tem Missa, às 19h30' })
    expect(remindersFor(PARISH).flatMap(({ titulo, texto }) => [...copyProblems(titulo, { min: 10, max: 40 }), ...copyProblems(texto, { min: 10, max: 100 })])).toEqual([])
  })

  it('desligado, não avisa nada', () => {
    expect(remindersFor({ ...PARISH, lembrar: false })).toEqual([])
  })

  it('acha as Missas de um dia', () => {
    expect(massesOn(PARISH, 0)).toHaveLength(2)
    expect(massesOn(PARISH, 3)).toEqual([])
  })

  it('no Android, limpa os antigos e marca toda semana, sem alarme exato', async () => {
    const { calls, scheduled, notifier } = fakeNotifier('granted')
    await applyReminders(notifier, PARISH)
    expect(calls).toEqual([`cancela ${REMINDER_IDS.length}`, 'canal', 'marca 2'])
    expect(scheduled[1]).toMatchObject({ isExactNotification: false, schedule: { on: { weekday: 1, hour: 17, minute: 30 } } })
  })

  it('sem permissão ou desligado, só limpa', async () => {
    const denied = fakeNotifier('denied')
    await applyReminders(denied.notifier, PARISH)
    const off = fakeNotifier('granted')
    await applyReminders(off.notifier, { ...PARISH, lembrar: false })
    expect([denied.calls, off.calls]).toEqual([[`cancela ${REMINDER_IDS.length}`], [`cancela ${REMINDER_IDS.length}`]])
  })
})
