import { describe, expect, it } from 'vitest'
import { copyProblems } from '../text/copyCheck'
import { INVITES } from './invites'

describe('convites prontos', () => {
  it('há um para chamar, um para pedir companhia, um para a família e um para quem recebeu uma oração', () => {
    expect(INVITES.map((invite) => invite.id)).toEqual(['ir-comigo', 'pedir-companhia', 'familia', 'rezei-por-voce'])
  })

  it('curtos, sem propaganda e sem link', () => {
    const problems = INVITES.flatMap((invite) => [...copyProblems(invite.rotulo, { min: 6, max: 34 }), ...copyProblems(invite.texto, { min: 20, max: 170 })])
    expect(problems).toEqual([])
    for (const invite of INVITES) expect(invite.texto, invite.id).not.toMatch(/https?:|baixe|aplicativo|Claritas/i)
  })
})
