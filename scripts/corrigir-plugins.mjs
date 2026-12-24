import { readFileSync, writeFileSync } from 'node:fs'

const PLUGINS = '../node_modules/@capacitor/'

const FIXES = [
  {
    name: 'lembretes',
    file: 'local-notifications/android/src/main/kotlin/com/capacitorjs/plugins/localnotifications/LocalNotificationManager.kt',
    from: 'alarmManager.set(AlarmManager.RTC, trigger, pendingIntent)',
    to: 'alarmManager.setWindow(AlarmManager.RTC_WAKEUP, trigger, 10 * 60 * 1000L, pendingIntent)',
  },
  {
    name: 'compartilhar',
    file: 'share/android/src/main/java/com/capacitorjs/plugins/share/SharePlugin.java',
    from: 'if (type == null || filesList.size() > 1) {',
    to: 'if (type == null) {',
  },
]

function fix({ name, file, from, to }) {
  const path = new URL(PLUGINS + file, import.meta.url)
  const source = readFileSync(path, 'utf8')
  if (source.includes(to)) return
  if (source.split(from).length !== 2) {
    console.error(`O plugin de ${name} mudou: reveja scripts/corrigir-plugins.mjs antes de gerar o app.`)
    process.exit(1)
  }
  writeFileSync(path, source.replace(from, to))
}

FIXES.forEach(fix)
