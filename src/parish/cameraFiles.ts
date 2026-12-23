import { Capacitor } from '@capacitor/core'
import { Directory, Filesystem } from '@capacitor/filesystem'

const FOLDER = 'Pictures'
const CAMERA_FILE = /^JPEG_.*\.jpg$/

export async function clearCameraFiles(): Promise<boolean> {
  if (Capacitor.getPlatform() !== 'android') return true
  try {
    const { files: root } = await Filesystem.readdir({ path: '', directory: Directory.External })
    if (!root.some(({ name }) => name === FOLDER)) return true
    const { files } = await Filesystem.readdir({ path: FOLDER, directory: Directory.External })
    const taken = files.filter(({ name }) => CAMERA_FILE.test(name))
    await Promise.all(taken.map(({ name }) => Filesystem.deleteFile({ path: `${FOLDER}/${name}`, directory: Directory.External })))
    return true
  } catch (error) {
    console.error('Falha ao apagar a foto original da câmera', error)
    return false
  }
}
