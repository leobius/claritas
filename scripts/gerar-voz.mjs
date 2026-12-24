import { access, mkdir, readFile, rename, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { ElevenLabsClient } from '@elevenlabs/elevenlabs-js'
import { createServer } from 'vite'

const MODEL = 'eleven_v4'
const FORMAT = 'wav_24000'
const AT_ONCE = 3
const CALM = { stability: 0.7, similarityBoost: 0.8 }

const [target, ele, ela, latim, latimResponde, ...only] = process.argv.slice(2)
if (!latimResponde) throw new Error('Uso: npm run voz -- <pasta> <voz dele> <voz dela> <voz do latim> <voz que responde em latim> [trechos]')
const oldSpelling = (phrase) => phrase.replace(/(c)ous(as?)\b/gi, '$1ôuz$2')
const VOICES = { ele, ela, latim, 'latim-responde': latimResponde }
if (!process.env.ELEVENLABS_API_KEY) throw new Error('Falta ELEVENLABS_API_KEY no arquivo .env')

async function appTexts() {
  const server = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' })
  try {
    const [{ everyClip }, { isLatin, voiceOf }, { latinSound }] = await Promise.all(['everyClip', 'speaker', 'latinSound'].map((name) => server.ssrLoadModule(`/src/voice/${name}.ts`)))
    return { texts: everyClip(), orderOf: (name, phrases) => (isLatin(name) ? { voice: VOICES[voiceOf(name)], language: 'it', phrases: withStops(phrases).map(latinSound) } : { voice: VOICES[voiceOf(name)], language: 'pt', phrases: withStops(phrases).map(oldSpelling) }) }
  } finally {
    await server.close()
  }
}

const opensAnother = (next) => next !== undefined && /^\p{Lu}/u.test(next)
const withStops = (phrases) => phrases.map((phrase, index) => (/[\p{L}\d]$/u.test(phrase) && opensAnother(phrases[index + 1]) ? `${phrase}.` : phrase))

function startsOf(phrases, { characters, characterStartTimesSeconds: times }) {
  if (characters.join('') !== phrases.join(' ')) throw new Error(`O tempo devolvido não bate com o texto: ${phrases[0]}`)
  const letters = phrases.map((phrase) => [...phrase].length)
  return letters.map((_, index) => times[letters.slice(0, index).reduce((sum, length) => sum + length + 1, 0)])
}

async function alreadyRecorded(name, order) {
  const file = join(target, `${name}.wav`)
  const [before, ...parts] = await Promise.allSettled([readFile(`${file}.txt`, 'utf8'), access(file), access(join(target, `${name}.json`))])
  return before.value === order && parts.every(({ status }) => status === 'fulfilled')
}

async function record(client, name, { voice, language, phrases }) {
  const file = join(target, `${name}.wav`)
  const text = phrases.join(' ')
  const order = `${voice}\n${text}`
  if (await alreadyRecorded(name, order)) return 0
  const { audioBase64, alignment } = await client.textToSpeech.convertWithTimestamps(voice, { text, modelId: MODEL, languageCode: language, outputFormat: FORMAT, voiceSettings: CALM })
  await writeFile(join(target, `${name}.json`), JSON.stringify(startsOf(phrases, alignment)))
  await writeFile(`${file}.parte`, Buffer.from(audioBase64, 'base64'))
  await rename(`${file}.parte`, file)
  await writeFile(`${file}.txt`, order)
  console.log(name)
  return text.length
}

const { texts, orderOf } = await appTexts()
const unknown = only.filter((name) => !texts[name])
if (unknown.length) throw new Error(`Trechos que não existem: ${unknown.join(', ')}`)

await mkdir(target, { recursive: true })
await writeFile(join(target, 'roteiro.json'), JSON.stringify(texts, null, 1))
const client = new ElevenLabsClient()
const queue = Object.entries(texts).filter(([name]) => !only.length || only.includes(name)).values()
const results = await Promise.allSettled(Array.from({ length: AT_ONCE }, async () => {
  let total = 0
  for (const [name, phrases] of queue) total += await record(client, name, orderOf(name, phrases))
  return total
}))
const failure = results.find(({ status }) => status === 'rejected')
if (failure) throw failure.reason
console.log(`${results.reduce((sum, { value }) => sum + value, 0)} letras gastas em ${target}`)
