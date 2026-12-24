import { copyFile, mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { join } from 'node:path'

const [source, folder = 'terco'] = process.argv.slice(2)
if (!source) throw new Error('Uso: node scripts/instalar-voz.mjs <pasta com marcas.json e os .ogg> [pasta em public/voz]')

const TARGET = join('public/voz', folder)
const clips = JSON.parse(await readFile(join(source, 'marcas.json'), 'utf8'))
const names = Object.keys(clips).toSorted()

await rm(TARGET, { recursive: true, force: true })
await mkdir(TARGET, { recursive: true })
await Promise.all(names.map((name) => copyFile(join(source, `${name}.ogg`), join(TARGET, `${name}.ogg`))))

const line = (name) => `  '${name}': { arquivo: '/voz/${folder}/${name}.ogg', dura: ${clips[name].dura}, marcas: [${clips[name].marcas.join(', ')}] },`
await writeFile('src/rosary/voiceClips.ts', `import type { VoiceClip } from './voice'\n\nexport const VOICE_CLIPS: Readonly<Record<string, VoiceClip>> = {\n${names.map(line).join('\n')}\n}\n`)
console.log(`${names.length} trechos em ${TARGET}`)
