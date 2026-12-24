import { access, mkdir, readFile, rename, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { buffer } from 'node:stream/consumers'
import { ElevenLabsClient } from '@elevenlabs/elevenlabs-js'
import { createServer } from 'vite'

const MODEL = 'eleven_v4'
const FORMAT = 'wav_24000'
const AT_ONCE = 2
const CALM = { stability: 0.7, similarityBoost: 0.8 }

const [target, leader, answerer, ...only] = process.argv.slice(2)
if (!target || !leader || !answerer) throw new Error('Uso: npm run voz -- <pasta> <voz que puxa> <voz que responde> [trechos]')
if (!process.env.ELEVENLABS_API_KEY) throw new Error('Falta ELEVENLABS_API_KEY no arquivo .env')

async function rosaryTexts() {
  const server = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' })
  try {
    const load = (path) => server.ssrLoadModule(path)
    const [{ clipTexts }, { rosaryScript }, { rosaryWalk }, { ROSARY_MYSTERIES }] = await Promise.all(['/src/rosary/clipTexts.ts', '/src/rosary/script.ts', '/src/content/learn/rosaryWalk.ts', '/src/prayers/index.ts'].map(load))
    return Object.assign({}, ...ROSARY_MYSTERIES.map((set) => clipTexts(rosaryScript(rosaryWalk(set), set).linhas)))
  } finally {
    await server.close()
  }
}

async function alreadyRecorded(file, order) {
  const [audio, before] = await Promise.allSettled([access(file), readFile(`${file}.txt`, 'utf8')])
  return audio.status === 'fulfilled' && before.value === order
}

async function record(client, name, text) {
  const file = join(target, `${name}.wav`)
  const voice = name.includes('-responde') ? answerer : leader
  const order = `${voice}\n${text}`
  if (await alreadyRecorded(file, order)) return 0
  const audio = await client.textToSpeech.convert(voice, { text, modelId: MODEL, languageCode: 'pt', outputFormat: FORMAT, voiceSettings: CALM })
  await writeFile(`${file}.parte`, await buffer(audio))
  await rename(`${file}.parte`, file)
  await writeFile(`${file}.txt`, order)
  console.log(name)
  return text.length
}

const texts = await rosaryTexts()
const unknown = only.filter((name) => !texts[name])
if (unknown.length) throw new Error(`Trechos que não existem: ${unknown.join(', ')}`)

await mkdir(target, { recursive: true })
await writeFile(join(target, 'roteiro.json'), JSON.stringify(texts, null, 1))
const client = new ElevenLabsClient()
const queue = Object.entries(texts).filter(([name]) => !only.length || only.includes(name)).values()
const results = await Promise.allSettled(Array.from({ length: AT_ONCE }, async () => {
  let total = 0
  for (const [name, phrases] of queue) total += await record(client, name, phrases.join(' '))
  return total
}))
const failure = results.find(({ status }) => status === 'rejected')
if (failure) throw failure.reason
console.log(`${results.reduce((sum, { value }) => sum + value, 0)} letras gastas em ${target}`)
