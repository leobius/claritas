import { mkdir, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { createServer } from 'vite'

const TARGET = 'public/dados/dias'
const server = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' })
try {
  const { WIDGET_YEARS, yearFile } = await server.ssrLoadModule('/src/widget/days.ts')
  await mkdir(TARGET, { recursive: true })
  await Promise.all(WIDGET_YEARS.map((year) => writeFile(join(TARGET, `${year}.json`), yearFile(year))))
  console.log(`${WIDGET_YEARS.length} anos em ${TARGET}`)
} finally {
  await server.close()
}
