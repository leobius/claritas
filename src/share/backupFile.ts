import { Capacitor } from '@capacitor/core'
import { Encoding } from '@capacitor/filesystem'
import { Share } from '@capacitor/share'
import { isAbort, type ShareResult } from './shareCard'
import { writeSharedFile } from './sharedFiles'

const REVOKE_DELAY_MS = 10_000

async function saveNative(name: string, content: string): Promise<void> {
  const uri = await writeSharedFile(name, content, Encoding.UTF8)
  await Share.share({ title: name, files: [uri], dialogTitle: 'Guardar a cópia da Claritas' })
}

function saveWeb(name: string, content: string): void {
  const url = URL.createObjectURL(new Blob([content], { type: 'application/json' }))
  const link = document.createElement('a')
  link.href = url
  link.download = name
  link.click()
  setTimeout(() => URL.revokeObjectURL(url), REVOKE_DELAY_MS)
}

export async function saveBackupFile(name: string, content: string): Promise<ShareResult> {
  try {
    if (Capacitor.isNativePlatform()) await saveNative(name, content)
    else saveWeb(name, content)
    return 'compartilhado'
  } catch (error) {
    if (isAbort(error)) return 'cancelado'
    console.error('Falha ao guardar a cópia', error)
    return 'falhou'
  }
}
