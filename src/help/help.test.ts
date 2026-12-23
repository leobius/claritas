import { describe, expect, it } from 'vitest'
import { copyProblems } from '../text/copyCheck'
import { HELP_LINES, callLink, helpLine } from '.'

describe('telefones de ajuda', () => {
  it('o CVV e o Disque 100 estão lá e ligam para o número certo', () => {
    const cvv = helpLine('cvv')
    const disque = helpLine('disque-100')
    expect(cvv && callLink(cvv)).toBe('tel:188')
    expect(disque && callLink(disque)).toBe('tel:100')
  })

  it('cada linha diz para que serve, em que horário e de onde veio a informação', () => {
    const problems = HELP_LINES.flatMap((line) => [
      ...copyProblems(line.nome, { min: 3, max: 44 }),
      ...copyProblems(line.horario, { min: 4, max: 70 }),
      ...copyProblems(line.paraQue, { min: 20, max: 170 }),
    ])
    expect(problems).toEqual([])
    for (const line of HELP_LINES) expect(line.fonte, line.id).toMatch(/^https:\/\//)
  })
})
