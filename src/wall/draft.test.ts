import { describe, expect, it } from 'vitest'
import { LIMITS } from '../cloud/contract'
import { canComment, canPublish, cleanDraft, roomLeft, withReadyComment } from './draft'
import { READY_ANSWERS, READY_COMMENTS } from './texts'

describe('rascunho do pedido', () => {
  it('arruma os espaços e guarda as linhas', () => {
    expect(cleanDraft('  Rezem   por mim \n\n\n\n Amanhã  tenho prova ')).toBe('Rezem por mim\n\nAmanhã tenho prova')
  })

  it('só publica dentro dos limites do servidor', () => {
    expect(canPublish('   oi   ')).toBe(false)
    expect(canPublish('Rezem por mim')).toBe(true)
    expect(canPublish('a'.repeat(LIMITS.intencao.max + 1))).toBe(false)
    expect(canComment(' ')).toBe(false)
    expect(canComment('Força.')).toBe(true)
  })

  it('fala do espaço só perto do fim', () => {
    expect(roomLeft('Rezem por mim', 400)).toBe('')
    expect(roomLeft('a'.repeat(380), 400)).toBe('Cabem mais 20 letras')
    expect(roomLeft('a'.repeat(399), 400)).toBe('Cabe mais 1 letra')
    expect(roomLeft('a'.repeat(400), 400)).toBe('Não cabe mais nada')
  })

  it('a frase pronta troca outra frase pronta e nunca apaga o que a pessoa escreveu', () => {
    expect(withReadyComment('', READY_COMMENTS[0])).toBe(READY_COMMENTS[0])
    expect(withReadyComment(READY_COMMENTS[0], READY_COMMENTS[1])).toBe(READY_COMMENTS[1])
    expect(withReadyComment(READY_ANSWERS[0], READY_ANSWERS[1])).toBe(READY_ANSWERS[1])
    expect(withReadyComment('Li o seu pedido.', READY_COMMENTS[0])).toBe(`Li o seu pedido. ${READY_COMMENTS[0]}`)
  })
})
