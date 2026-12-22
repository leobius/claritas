import { spawnSync } from 'node:child_process'
import { copyFileSync, mkdirSync, mkdtempSync, readdirSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const FINAL_SAMPLES = '96'
const root = fileURLToPath(new URL('..', import.meta.url))
const blender = process.env.BLENDER ?? 'blender'
const samples = process.argv[2] ?? FINAL_SAMPLES
const out = mkdtempSync(join(tmpdir(), 'igreja-'))
const assets = join(root, 'src/animations/church/assets')

const { status, error } = spawnSync(blender, ['-b', '--factory-startup', '--python-exit-code', '1', '-P', join(root, 'scripts/igreja/bake.py'), '--', out, samples], { stdio: 'inherit' })
if (error || status !== 0) {
  console.error(error ? `Não foi possível abrir o Blender (${blender}). Indique o caminho em BLENDER.` : 'O Blender parou antes do fim; nada foi trocado.')
  rmSync(out, { recursive: true, force: true })
  process.exit(1)
}
mkdirSync(assets, { recursive: true })
const ready = readdirSync(out).filter((name) => name.endsWith('.webp') || name === 'igreja.bin')
ready.forEach((name) => copyFileSync(join(out, name), join(assets, name)))
rmSync(out, { recursive: true, force: true })
console.log(`${ready.length} arquivos em ${assets}`)
