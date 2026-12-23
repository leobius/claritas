import { Capacitor } from '@capacitor/core'
import { Directory, Filesystem, type Encoding } from '@capacitor/filesystem'

const FOLDER = 'compartilhar'
const OLD_COPY = /^claritas-copia-.*\.json$/

export async function writeSharedFile(name: string, data: string, encoding?: Encoding): Promise<string> {
  const file = await Filesystem.writeFile({ path: `${FOLDER}/${name}`, data, directory: Directory.Cache, recursive: true, encoding })
  return file.uri
}

export async function clearSharedFiles(): Promise<boolean> {
  if (!Capacitor.isNativePlatform()) return true
  try {
    const { files } = await Filesystem.readdir({ path: '', directory: Directory.Cache })
    if (files.some((file) => file.name === FOLDER)) await Filesystem.rmdir({ path: FOLDER, directory: Directory.Cache, recursive: true })
    const copies = files.filter((file) => OLD_COPY.test(file.name))
    await Promise.all(copies.map((file) => Filesystem.deleteFile({ path: file.name, directory: Directory.Cache })))
    return true
  } catch (error) {
    console.error('Falha ao apagar os arquivos temporários', error)
    return false
  }
}
