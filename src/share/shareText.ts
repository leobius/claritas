import { Capacitor } from '@capacitor/core'
import { Share } from '@capacitor/share'
import { isAbort, type ShareResult } from './shareCard'

export async function shareText(title: string, text: string): Promise<ShareResult> {
  try {
    if (Capacitor.isNativePlatform()) {
      await Share.share({ title, text, dialogTitle: title })
      return 'compartilhado'
    }
    if (typeof navigator.share === 'function') {
      await navigator.share({ title, text })
      return 'compartilhado'
    }
    await navigator.clipboard.writeText(text)
    return 'copiado'
  } catch (error) {
    if (isAbort(error)) return 'cancelado'
    console.error('Falha ao compartilhar o texto', error)
    return 'falhou'
  }
}
