import type { Line } from './script'

interface Run {
  readonly clipe: string
  readonly passo: number
  readonly frases: readonly string[]
}

function joinRuns(runs: readonly Run[], { clipe, passo, texto }: Line): readonly Run[] {
  if (!clipe) return runs
  const last = runs.at(-1)
  if (last?.clipe === clipe && last.passo === passo) return [...runs.slice(0, -1), { ...last, frases: [...last.frases, texto] }]
  return [...runs, { clipe, passo, frases: [texto] }]
}

export function clipTexts(linhas: readonly Line[]): Readonly<Record<string, readonly string[]>> {
  const runs = linhas.reduce(joinRuns, [])
  return Object.fromEntries(runs.toReversed().map(({ clipe, frases }) => [clipe, frases]))
}
