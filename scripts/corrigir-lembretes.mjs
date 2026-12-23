import { readFileSync, writeFileSync } from 'node:fs'

const FILE = new URL('../node_modules/@capacitor/local-notifications/android/src/main/kotlin/com/capacitorjs/plugins/localnotifications/LocalNotificationManager.kt', import.meta.url)
const LOOSE = 'alarmManager.set(AlarmManager.RTC, trigger, pendingIntent)'
const TEN_MINUTES = 'alarmManager.setWindow(AlarmManager.RTC_WAKEUP, trigger, 10 * 60 * 1000L, pendingIntent)'

const source = readFileSync(FILE, 'utf8')

if (!source.includes(TEN_MINUTES)) {
  if (source.split(LOOSE).length !== 2) {
    console.error('O plugin de lembretes mudou: reveja scripts/corrigir-lembretes.mjs antes de gerar o app.')
    process.exit(1)
  }
  writeFileSync(FILE, source.replace(LOOSE, TEN_MINUTES))
}
