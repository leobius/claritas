import { describe, expect, it } from 'vitest'
import { CloudError } from '../cloud/errors'
import { INTENTION_LIFE_DAYS, LIMITS } from '../cloud/contract'
import { copyProblems } from '../text/copyCheck'
import { failureText, isGone } from './failures'
import { KEPT_DRAFT, READY_ANSWERS, READY_COMMENTS, REASONS, SHORT_PRAYERS, shortPrayerFor, SUSPENDED, WALL_INTRO, WALL_RULES } from './texts'

describe('textos do mural', () => {
  it('seguem as regras de texto do app', () => {
    const problems = [WALL_INTRO, SUSPENDED, KEPT_DRAFT, ...WALL_RULES, ...REASONS.map(({ rotulo }) => rotulo), ...SHORT_PRAYERS.flatMap(({ texto, origem }) => [texto, origem])].flatMap((text) => copyProblems(text, { min: 10, max: 130 }))
    const ready = [...READY_COMMENTS, ...READY_ANSWERS].flatMap((text) => copyProblems(text, { min: 10, max: 44 }))
    expect([...problems, ...ready]).toEqual([])
  })

  it('as frases prontas cabem num comentário', () => {
    for (const text of [...READY_COMMENTS, ...READY_ANSWERS]) expect(text.length).toBeLessThanOrEqual(LIMITS.comentario.max)
  })

  it('a regra dos dias diz o prazo do servidor', () => {
    expect(WALL_RULES.join(' ')).toContain(`${INTENTION_LIFE_DAYS} dias`)
  })

  it('o mesmo pedido traz sempre a mesma oração', () => {
    expect(shortPrayerFor('abc')).toBe(shortPrayerFor('abc'))
    expect(new Set(['a', 'b', 'c', 'd'].map((id) => shortPrayerFor(id).texto)).size).toBe(SHORT_PRAYERS.length)
  })
})

describe('quando algo falha', () => {
  it('sem rede, publicar e comentar dizem que o texto continua ali', () => {
    const error = new CloudError('sem-rede')
    expect(failureText(error, 'publicar')).toContain('O seu texto continua aqui')
    expect(failureText(error, 'comentar')).toContain('O seu texto continua aqui')
  })

  it('erro desconhecido cai na frase da tarefa', () => {
    expect(failureText(new Error('x'), 'denunciar')).toBe('A denúncia não foi enviada. Tente de novo.')
    expect(failureText(new CloudError('suspenso'), 'publicar')).toBe('A sua conta não pode escrever no mural por enquanto.')
  })

  it('reconhece o pedido que já saiu do mural', () => {
    expect(isGone(new CloudError('nao-encontrado'))).toBe(true)
    expect(isGone(new CloudError('sem-rede'))).toBe(false)
  })

  it('as frases de falha seguem as regras de texto', () => {
    const codes = ['sem-rede', 'sem-conta', 'nao-encontrado', 'sem-permissao', 'muitos-pedidos', 'suspenso', 'texto-invalido', 'falha'] as const
    const tasks = ['abrir', 'publicar', 'comentar', 'rezei', 'coracao', 'denunciar', 'bloquear', 'desbloquear', 'apagar', 'moderar'] as const
    const problems = tasks.flatMap((task) => codes.flatMap((code) => copyProblems(failureText(new CloudError(code), task), { min: 15, max: 110 })))
    expect(problems).toEqual([])
  })
})
