import { Capacitor } from '@capacitor/core'
import { Share } from '@capacitor/share'
import { paintingOf } from '../content/artLight'
import type { EncounterCover } from '../saints/encontros/types'
import type { Saint } from '../saints/types'
import { renderCardImages, type CardImageInput } from './cardImage'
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

function fileNames(file: string, count: number): readonly string[] {
  if (count < 2) return [file]
  const dot = file.lastIndexOf('.')
  return Array.from({ length: count }, (_, index) => `${file.slice(0, dot)}-${index + 1}${file.slice(dot)}`)
}

async function shareNative(blobs: readonly Blob[], { title, text, file, heading }: ImageMessage): Promise<ShareResult> {
  if (blobs.length === 0) {
    await Share.share({ title, text, dialogTitle: heading })
    return 'compartilhado'
  }
  const names = fileNames(file, blobs.length)
  const files = await blobs.reduce<Promise<readonly string[]>>(async (done, blob, index) => {
    const before = await done
    return [...before, await writeSharedFile(names[index], await toBase64(blob))]
  }, Promise.resolve([]))
  await Share.share({ title, text, files: [...files], dialogTitle: heading })
  return 'compartilhado'
}

async function shareWeb(blobs: readonly Blob[], { title, text, file }: ImageMessage): Promise<ShareResult> {
  const names = fileNames(file, blobs.length)
  const files = blobs.map((blob, index) => new File([blob], names[index], { type: blob.type }))
  if (files.length > 0 && navigator.canShare?.({ files })) {
    await navigator.share({ title, text, files })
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

async function shareImages(render: () => Promise<readonly Blob[]>, message: ImageMessage): Promise<ShareResult> {
  try {
    const blobs = await render()
    return Capacitor.isNativePlatform() ? await shareNative(blobs, message) : await shareWeb(blobs, message)
  } catch (error) {
    if (isAbort(error)) return 'cancelado'
    console.error('Falha ao compartilhar a imagem', error)
    return 'falhou'
  }
}

export function shareDayCard(input: CardImageInput): Promise<ShareResult> {
  return shareImages(() => renderCardImages(input), {
    title: input.card.titulo,
    text: shareMessage(),
    file: 'mensagem-do-dia.png',
    heading: 'Compartilhar a mensagem do dia',
  })
}

export function shareSaint(saint: Saint, cover: EncounterCover): Promise<ShareResult> {
  const story = async () => {
    const blob = await renderStoryImage({ gancho: cover.gancho, onde: cover.onde, nome: saint.nome, arte: paintingOf(saint) })
    return blob ? [blob] : []
  }
  return shareImages(story, {
    title: saint.nome,
    text: saintMessage(saint, cover),
    file: `${saint.id}.jpg`,
    heading: `Mandar ${saint.nome} para alguém`,
  })
}
