import { beforeEach, describe, expect, it, vi } from 'vitest'

const { files, device } = vi.hoisted(() => ({
  files: { writeFile: vi.fn(), readdir: vi.fn(), rmdir: vi.fn(), deleteFile: vi.fn() },
  device: { isNativePlatform: vi.fn(() => true) },
}))

vi.mock('@capacitor/core', () => ({ Capacitor: device }))
vi.mock('@capacitor/filesystem', () => ({ Directory: { Cache: 'CACHE' }, Filesystem: files }))

const { clearSharedFiles, writeSharedFile } = await import('./sharedFiles')

describe('arquivos temporários de compartilhar', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    device.isNativePlatform.mockReturnValue(true)
  })

  it('guarda o arquivo numa pasta só da Claritas', async () => {
    files.writeFile.mockResolvedValue({ uri: 'file:///cache/compartilhar/a.json' })
    expect(await writeSharedFile('a.json', '{}')).toBe('file:///cache/compartilhar/a.json')
    expect(files.writeFile).toHaveBeenCalledWith(expect.objectContaining({ path: 'compartilhar/a.json', directory: 'CACHE', recursive: true }))
  })

  it('apaga a pasta e as cópias antigas do caderno, sem tocar no resto', async () => {
    files.readdir.mockResolvedValue({ files: [{ name: 'compartilhar' }, { name: 'claritas-copia-2026-12-20.json' }, { name: 'WebView' }] })
    expect(await clearSharedFiles()).toBe(true)
    expect(files.rmdir).toHaveBeenCalledWith({ path: 'compartilhar', directory: 'CACHE', recursive: true })
    expect(files.deleteFile.mock.calls.map(([options]) => options.path)).toEqual(['claritas-copia-2026-12-20.json'])
  })

  it('não faz nada quando não há arquivos ou no navegador', async () => {
    files.readdir.mockResolvedValue({ files: [] })
    expect(await clearSharedFiles()).toBe(true)
    expect(files.rmdir).not.toHaveBeenCalled()
    device.isNativePlatform.mockReturnValue(false)
    expect(await clearSharedFiles()).toBe(true)
    expect(files.readdir).toHaveBeenCalledTimes(1)
  })

  it('avisa quando o aparelho não deixa apagar', async () => {
    const silence = vi.spyOn(console, 'error').mockImplementation(() => undefined)
    files.readdir.mockRejectedValue(new Error('bloqueado'))
    expect(await clearSharedFiles()).toBe(false)
    silence.mockRestore()
  })
})
