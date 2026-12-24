import { execFile } from 'node:child_process'
import { access, mkdir, readFile, stat, writeFile } from 'node:fs/promises'
import { availableParallelism } from 'node:os'
import { join } from 'node:path'
import { promisify } from 'node:util'

const RATE = 24000
const SILENCE = 184
const BEFORE = 0.05
const AFTER = 0.25
const AHEAD = 0.06
const APART = 0.2
const SOUND = 'highpass=f=70,loudnorm=I=-19:TP=-2:LRA=7'

const run = promisify(execFile)
const [source, target] = process.argv.slice(2)
if (!source || !target) throw new Error('Uso: node scripts/preparar-voz.mjs <pasta com os .wav> <pasta para os .ogg>')

const round = (seconds) => Math.round(seconds * 100) / 100
const readJson = async (path) => JSON.parse(await readFile(path, 'utf8'))
const ageOf = (path) => stat(path).then(({ mtimeMs }) => mtimeMs, () => 0)

function samplesOf(wav) {
  const start = wav.indexOf('data') + 8
  return new Int16Array(wav.buffer.slice(wav.byteOffset + start, wav.byteOffset + start + Math.floor((wav.length - start) / 2) * 2))
}

function voicedPart(samples) {
  const isLoud = (sample) => Math.abs(sample) > SILENCE
  const from = Math.max(0, samples.findIndex(isLoud) / RATE - BEFORE)
  const to = Math.min(samples.length, samples.findLastIndex(isLoud) + AFTER * RATE) / RATE
  return { from, to }
}

function marksOf(starts, from) {
  return starts.reduce((marks, start, index) => [...marks, index === 0 ? 0 : round(Math.max(marks[index - 1] + APART, start - from - AHEAD))], [])
}

async function isFresh(wav, ogg) {
  const [recorded, ready, marked] = await Promise.all([wav, ogg, join(target, 'marcas.json')].map(ageOf))
  return recorded < ready && ready < marked
}

async function prepare(name, before) {
  const wav = join(source, `${name}.wav`)
  const ogg = join(target, `${name}.ogg`)
  if (before && (await isFresh(wav, ogg))) return before
  await access(join(source, `${name}.json`))
  const { from, to } = voicedPart(samplesOf(await readFile(wav)))
  await run('ffmpeg', ['-v', 'error', '-y', '-ss', String(from), '-to', String(to), '-i', wav, '-af', SOUND, '-ar', String(RATE), '-ac', '1', '-c:a', 'libopus', '-b:a', '32k', '-map_metadata', '-1', ogg])
  return { dura: round(to - from), marcas: marksOf(await readJson(join(source, `${name}.json`)), from) }
}

await mkdir(target, { recursive: true })
const names = Object.keys(await readJson(join(source, 'roteiro.json')))
const before = await readJson(join(target, 'marcas.json')).catch(() => ({}))
const queue = names.values()
const done = await Promise.all(Array.from({ length: Math.ceil(availableParallelism() / 2) }, async () => {
  const mine = []
  for (const name of queue) mine.push([name, await prepare(name, before[name])])
  return mine
}))
const marks = Object.fromEntries(done.flat().toSorted(([a], [b]) => a.localeCompare(b)))
await writeFile(join(target, 'marcas.json'), JSON.stringify(marks, null, 1))
console.log(`${names.length} trechos, ${round(Object.values(marks).reduce((sum, { dura }) => sum + dura, 0) / 60)} minutos em ${target}`)
