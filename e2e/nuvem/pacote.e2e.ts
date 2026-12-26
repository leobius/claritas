import { readdirSync, readFileSync } from 'node:fs'
import { expect, test } from '@playwright/test'

const MARKS = ['simulada:', 'Minha irmã está grávida']

function scriptsIn(folder: string): string {
  return readdirSync(`${folder}/assets`)
    .filter((name) => name.endsWith('.js'))
    .map((name) => readFileSync(`${folder}/assets/${name}`, 'utf8'))
    .join('\n')
}

test('a conta de mentira não entra no pacote do celular', () => {
  const [simulated, production] = [scriptsIn('dist-simulada'), scriptsIn('dist')]
  for (const mark of MARKS) {
    expect(simulated.includes(mark), `${mark} no pacote de mentira`).toBe(true)
    expect(production.includes(mark), `${mark} no pacote do celular`).toBe(false)
  }
})
