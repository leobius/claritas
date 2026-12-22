import { writeFile } from 'node:fs/promises'
import { runnerImport } from 'vite'

const OUTPUT = new URL('../src/animations/figures/corpos.bin', import.meta.url)

const { module } = await runnerImport('/src/animations/figures/forge/forgeFigures.ts')
const bytes = await module.forgeFigures()
await writeFile(OUTPUT, bytes)
process.stdout.write(`corpos.bin: ${(bytes.length / 1024).toFixed(0)} KB\n`)
