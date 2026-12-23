import { execFile } from 'node:child_process'
import { readdir, readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { promisify } from 'node:util'

const run = promisify(execFile)
const FOLDER = 'public/cantos'
const TARGET_LUFS = -21
const MAX_PEAK_DB = -1
const TOLERANCE_DB = 0.2
const GAIN_UNIT = 256
const MAGIC = Buffer.from('OpusHead')
const GAIN_OFFSET = 16
const CRC_OFFSET = 22
const SEGMENTS_OFFSET = 26
const CRC_POLY = 0x04c11db7

const CRC_TABLE = Uint32Array.from({ length: 256 }, (_, index) => {
  let value = index << 24
  for (let bit = 0; bit < 8; bit++) value = value & 0x80000000 ? (value << 1) ^ CRC_POLY : value << 1
  return value >>> 0
})

function oggCrc(page) {
  return page.reduce((crc, byte) => ((crc << 8) ^ CRC_TABLE[((crc >>> 24) ^ byte) & 0xff]) >>> 0, 0)
}

function firstPageLength(file) {
  const segments = file[SEGMENTS_OFFSET]
  const sizes = file.subarray(SEGMENTS_OFFSET + 1, SEGMENTS_OFFSET + 1 + segments)
  return SEGMENTS_OFFSET + 1 + segments + sizes.reduce((sum, size) => sum + size, 0)
}

function withGain(file, changeDb) {
  const head = file.indexOf(MAGIC)
  if (head < 0) throw new Error('não é Ogg Opus')
  const copy = Buffer.from(file)
  const at = head + GAIN_OFFSET
  copy.writeInt16LE(copy.readInt16LE(at) + Math.round(changeDb * GAIN_UNIT), at)
  const page = copy.subarray(0, firstPageLength(copy))
  page.writeUInt32LE(0, CRC_OFFSET)
  page.writeUInt32LE(oggCrc(page), CRC_OFFSET)
  return copy
}

async function measure(path) {
  const { stderr } = await run('ffmpeg', ['-hide_banner', '-nostats', '-i', path, '-af', 'loudnorm=print_format=json', '-f', 'null', '-'])
  const report = JSON.parse(stderr.slice(stderr.lastIndexOf('{'), stderr.lastIndexOf('}') + 1))
  return { loudness: Number(report.input_i), peak: Number(report.input_tp) }
}

async function level(name) {
  const path = join(FOLDER, name)
  const { loudness, peak } = await measure(path)
  const change = Math.min(TARGET_LUFS - loudness, MAX_PEAK_DB - peak)
  if (Math.abs(change) > TOLERANCE_DB) await writeFile(path, withGain(await readFile(path), change))
  return `${name.padEnd(32)} ${loudness.toFixed(1)} LUFS, pico ${peak.toFixed(1)} dB, ajuste ${change.toFixed(1)} dB`
}

const files = (await readdir(FOLDER)).filter((name) => name.endsWith('.ogg'))
console.log((await Promise.all(files.map(level))).join('\n'))
