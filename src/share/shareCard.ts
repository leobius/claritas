import { Capacitor } from '@capacitor/core'
import { Share } from '@capacitor/share'
import { paintingOf } from '../content/artLight'
import type { EncounterCover } from '../saints/encontros/types'
import type { Saint } from '../saints/types'
import { renderCardImage, type CardImageInput } from './cardImage'
import { writeSharedFile } from './sharedFiles'
import { saintMessage, shareMessage } from './shareMessage'
import { renderStoryImage } from './storyImage'

export type ShareResult = 'compartilhado' | 'copiado' | 'cancelado' | 'falhou'

function toBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result).split(',')[1] ?? '')
    reader.onerror = () => reject(reader.error)
    reader.readAsDataURL(blob)
  })
}

interface ImageMessage {
  readonly title: string
  readonly text: string
  readonly file: string
  readonly heading: string
}

async function shareNative(blob: Blob | undefined, { title, text, file, heading }: ImageMessage): Promise<ShareResult> {
  if (!blob) {
    await Share.share({ title, text, dialogTitle: heading })
    return 'compartilhado'
  }
  const uri = await writeSharedFile(file, await toBase64(blob))
  await Share.share({ title, text, files: [uri], dialogTitle: heading })
  return 'compartilhado'
}

async function shareWeb(blob: Blob | undefined, { title, text, file }: ImageMessage): Promise<ShareResult> {
  const image = blob ? new File([blob], file, { type: blob.type }) : undefined
  if (image && navigator.canShare?.({ files: [image] })) {
    await navigator.share({ title, text, files: [image] })
    return 'compartilhado'
  }
  if (typeof navigator.share === 'function') {
    await navigator.share({ title, text })
    return 'compartilhado'
  }
  await navigator.clipboard.writeText(text)
  return 'copiado'
}

export function isAbort(error: unknown): boolean {
  const message = error instanceof Error ? `${error.name} ${error.message}` : String(error)
  return /abort|cancel/i.test(message)
}

async function shareImage(render: () => Promise<Blob | undefined>, message: ImageMessage): Promise<ShareResult> {
  try {
    const blob = await render()
    return Capacitor.isNativePlatform() ? await shareNative(blob, message) : await shareWeb(blob, message)
  } catch (error) {
    if (isAbort(error)) return 'cancelado'
    console.error('Falha ao compartilhar a imagem', error)
    return 'falhou'
  }
}

export function shareDayCard(input: CardImageInput): Promise<ShareResult> {
  return shareImage(() => renderCardImage(input), {
    title: input.card.titulo,
    text: shareMessage(),
    file: 'mensagem-do-dia.png',
    heading: 'Compartilhar a mensagem do dia',
  })
}

export function shareSaint(saint: Saint, cover: EncounterCover): Promise<ShareResult> {
  return shareImage(() => renderStoryImage({ gancho: cover.gancho, onde: cover.onde, nome: saint.nome, arte: paintingOf(saint) }), {
    title: saint.nome,
    text: saintMessage(saint, cover),
    file: `${saint.id}.jpg`,
    heading: `Mandar ${saint.nome} para alguém`,
  })
}
