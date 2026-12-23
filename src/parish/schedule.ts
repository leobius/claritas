import type { LocalNotificationsPlugin } from '@capacitor/local-notifications'
import type { Parish } from '../storage/parish'
import { REMINDER_IDS, remindersFor } from './reminders'

type Notifier = Pick<LocalNotificationsPlugin, 'checkPermissions' | 'requestPermissions' | 'createChannel' | 'cancel' | 'schedule'>

const CHANNEL = { id: 'missa', name: 'Lembrete da Missa', description: 'Avisa antes da Missa que você escolheu.', importance: 4 } as const

export async function applyReminders(notifier: Notifier, parish: Parish): Promise<void> {
  await notifier.cancel({ notifications: REMINDER_IDS.map((id) => ({ id })) })
  const reminders = remindersFor(parish)
  if (reminders.length === 0 || (await notifier.checkPermissions()).display !== 'granted') return
  await notifier.createChannel(CHANNEL)
  await notifier.schedule({
    notifications: reminders.map(({ id, titulo, texto, dia, hora, minuto }) => ({
      id,
      title: titulo,
      body: texto,
      channelId: CHANNEL.id,
      isExactNotification: false,
      schedule: { on: { weekday: dia + 1, hour: hora, minute: minuto }, allowWhileIdle: true },
    })),
  })
}

async function notifier(): Promise<{ readonly plugin: Notifier } | undefined> {
  const { Capacitor } = await import('@capacitor/core')
  if (Capacitor.getPlatform() !== 'android') return undefined
  const { LocalNotifications } = await import('@capacitor/local-notifications')
  return { plugin: LocalNotifications }
}

let queue: Promise<void> = Promise.resolve()

export function syncReminders(parish: Parish): Promise<void> {
  queue = queue
    .then(async () => {
      const holder = await notifier()
      if (holder) await applyReminders(holder.plugin, parish)
    })
    .catch((error: unknown) => console.error('Falha ao marcar o lembrete da Missa', error))
  return queue
}

export async function canRemind(): Promise<boolean> {
  const holder = await notifier()
  return holder !== undefined && (await holder.plugin.checkPermissions()).display === 'granted'
}

export async function askToRemind(): Promise<boolean> {
  const holder = await notifier()
  return holder !== undefined && (await holder.plugin.requestPermissions()).display === 'granted'
}
