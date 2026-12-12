import { Capacitor } from '@capacitor/core'
import { Directory, Filesystem } from '@capacitor/filesystem'
import { Share } from '@capacitor/share'
import { APP_INVITE } from './appLinks'
import { renderCardImage, type CardImageInput } from './cardImage'
import { shareText } from './wrap'

export type ShareResult = 'compartilhado' | 'copiado' | 'cancelado' | 'falhou'

function toBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result).split(',')[1] ?? '')
    reader.onerror = () => reject(reader.error)
    reader.readAsDataURL(blob)
  })
}

async function shareNative(blob: Blob | undefined, title: string, text: string): Promise<ShareResult> {
  if (!blob) {
    await Share.share({ title, text, dialogTitle: 'Compartilhar o cartão do dia' })
    return 'compartilhado'
  }
  const file = await Filesystem.writeFile({ path: 'cartao-do-dia.png', data: await toBase64(blob), directory: Directory.Cache })
  await Share.share({ title, text, files: [file.uri], dialogTitle: 'Compartilhar o cartão do dia' })
  return 'compartilhado'
}

async function shareWeb(blob: Blob | undefined, title: string, text: string): Promise<ShareResult> {
  const file = blob ? new File([blob], 'cartao-do-dia.png', { type: 'image/png' }) : undefined
  if (file && navigator.canShare?.({ files: [file] })) {
    await navigator.share({ title, text, files: [file] })
    return 'compartilhado'
  }
  if (typeof navigator.share === 'function') {
    await navigator.share({ title, text })
    return 'compartilhado'
  }
  await navigator.clipboard.writeText(text)
  return 'copiado'
}

function isAbort(error: unknown): boolean {
  const message = error instanceof Error ? `${error.name} ${error.message}` : String(error)
  return /abort|cancel/i.test(message)
}

export async function shareDayCard(input: CardImageInput): Promise<ShareResult> {
  const { card } = input
  const costumes = card.costumes.map((c) => `${c.lenda ? 'Lenda piedosa' : 'Costume tradicional'}: ${c.texto} (Fonte: ${c.fonte})`)
  const live = card.paraViverHoje ?? card.pratica
  const text = shareText(`${input.dateLabel} · ${card.titulo}`, [card.texto, ...costumes, live ? `Para viver hoje: ${live}` : '', card.oracao ?? '', APP_INVITE])
  try {
    const blob = await renderCardImage(input)
    return Capacitor.isNativePlatform() ? await shareNative(blob, card.titulo, text) : await shareWeb(blob, card.titulo, text)
  } catch (error) {
    if (isAbort(error)) return 'cancelado'
    console.error('Falha ao compartilhar o cartão', error)
    return 'falhou'
  }
}
