import { describe, expect, it } from 'vitest'
import { chooseMotive, EMPTY_JOURNEY, MOTIVES, reachStep } from '../storage/journey'
import { pathById } from './index'
import { firstPage, nextStep, STEPS_BY_MOTIVE } from './nextStep'

const TODAY = '2027-01-08'
const at = (id: 'voltar' | 'primeira-vez', passo: number, total = 9) => ({ id, passo, total })

describe('a linha de Hoje', () => {
  it('sem motivo e sem parada, não mostra nada', () => {
    expect(nextStep(EMPTY_JOURNEY, TODAY)).toBeUndefined()
  })

  it('o que ficou pela metade vem antes da sugestão', () => {
    const journey = reachStep(chooseMotive(EMPTY_JOURNEY, 'rezar'), at('voltar', 3), TODAY)
    expect(nextStep(journey, TODAY)).toEqual({ tipo: 'parado', id: 'voltar' })
  })

  it('uma parada antiga sai sozinha', () => {
    const journey = reachStep(EMPTY_JOURNEY, at('voltar', 3), TODAY)
    expect(nextStep(journey, '2027-02-07')).toBeDefined()
    expect(nextStep(journey, '2027-02-08')).toBeUndefined()
  })

  it('sugere o primeiro caminho ainda não lido, até acabar', () => {
    const start = chooseMotive(EMPTY_JOURNEY, 'voltar')
    expect(nextStep(start, TODAY)).toEqual({ tipo: 'sugestao', id: 'voltar' })
    expect(nextStep(reachStep(start, at('voltar', 8), TODAY), TODAY)).toEqual({ tipo: 'sugestao', id: 'comecar-a-rezar' })
    expect(nextStep({ ...start, feitos: STEPS_BY_MOTIVE.voltar }, TODAY)).toBeUndefined()
    expect(nextStep({ ...start, dispensado: true }, TODAY)).toBeUndefined()
  })

  it('o que vem depois do primeiro mês espera três semanas', () => {
    const start = { ...chooseMotive(EMPTY_JOURNEY, 'voltar'), feitos: ['comecar-a-rezar', 'diante-do-sacrario'] as const }
    const done = reachStep(start, at('voltar', 8), TODAY)
    expect(nextStep(done, TODAY)).toBeUndefined()
    expect(nextStep(done, '2027-01-28')).toBeUndefined()
    expect(nextStep(done, '2027-01-29')).toEqual({ tipo: 'sugestao', id: 'um-mes-depois' })
    expect(nextStep({ ...done, ultimo: null }, TODAY)).toEqual({ tipo: 'sugestao', id: 'um-mes-depois' })
  })

  it('toda sugestão existe, e só quem já vai à Missa entra pelo Missário', () => {
    MOTIVES.flatMap((motive) => STEPS_BY_MOTIVE[motive]).forEach((id) => expect(pathById(id)).toBeDefined())
    expect(firstPage('primeira-vez')).toEqual({ kind: 'caminho', id: 'primeira-vez' })
    expect(firstPage('fundo')).toBeUndefined()
  })
})
