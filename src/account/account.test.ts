import { describe, expect, it } from 'vitest'
import { CloudError } from '../cloud/errors'
import { copyProblems } from '../text/copyCheck'
import { birthKey, checkBirth, emailError, nameError, newPasswordError } from './form'
import { savedAtLabel } from './savedAt'
import { ACCOUNT_REASON, accountFailure, CONFIRM_EMAIL, CONSENT, COPY_CONTENT, COPY_STATUS, DELETE_TEXT, DELETION_PENDING, FIELD_ERRORS, OTHER_PERSON, SUSPENDED_TEXT, TERMS_INTRO, TERMS_SECTIONS, TOO_YOUNG } from './texts'

describe('campos da conta', () => {
  it('confere e-mail, senha nova e nome', () => {
    expect(emailError(' teresa@exemplo.com ')).toBe('')
    for (const wrong of ['', 'teresa', 'teresa@', 'teresa@exemplo', 'te resa@exemplo.com']) expect(emailError(wrong), wrong).toBe(FIELD_ERRORS.email)
    expect(newPasswordError('12345678')).toBe('')
    expect(newPasswordError('1234567')).toBe(FIELD_ERRORS.senhaCurta)
    expect(nameError('Zé')).toBe('')
    expect(nameError('  A  ')).toBe(FIELD_ERRORS.nome)
  })

  it('monta a data de nascimento e separa a errada da que ainda não chegou aos 16', () => {
    expect(birthKey({ dia: '5', mes: '1', ano: '2008' })).toBe('2008-01-05')
    expect(checkBirth('2008-01-05', '2027-01-02')).toBe('ok')
    expect(checkBirth('2012-01-05', '2027-01-02')).toBe('cedo')
    for (const parts of [{ dia: '31', mes: '2', ano: '2008' }, { dia: '', mes: '', ano: '' }, { dia: '5', mes: '1', ano: '08' }]) {
      expect(checkBirth(birthKey(parts), '2027-01-02')).toBe('invalida')
    }
  })
})

describe('última cópia', () => {
  const now = new Date(2027, 0, 2, 12, 0)

  it('diz o dia como as pessoas dizem', () => {
    expect(savedAtLabel(new Date(2027, 0, 2, 10, 5).toISOString(), now)).toBe('hoje, às 10:05')
    expect(savedAtLabel(new Date(2027, 0, 1, 21, 40).toISOString(), now)).toBe('ontem, às 21:40')
    expect(savedAtLabel(new Date(2026, 11, 24, 21, 40).toISOString(), now)).toBe('em 24 de dezembro')
    expect(savedAtLabel('nada', now)).toBe('')
  })
})

describe('textos da conta', () => {
  it('não avisa nada quando a pessoa desistiu, e sempre diz algo no resto', () => {
    expect(accountFailure(new CloudError('cancelado'))).toBe('')
    expect(accountFailure(new CloudError('senha-errada'))).toContain('senha')
    expect(accountFailure(new Error('qualquer'))).toContain('Tente de novo')
  })

  it('seguem o padrão da casa', () => {
    const texts = [
      ...Object.values(ACCOUNT_REASON), ...Object.values(FIELD_ERRORS), ...Object.values(CONSENT), ...Object.values(COPY_STATUS), ...Object.values(OTHER_PERSON),
      COPY_CONTENT, DELETE_TEXT, ...Object.values(CONFIRM_EMAIL), ...Object.values(DELETION_PENDING), SUSPENDED_TEXT, TERMS_INTRO, TOO_YOUNG.titulo, ...TOO_YOUNG.paragrafos,
      ...(['sem-rede', 'senha-errada', 'email-em-uso', 'senha-fraca', 'muitos-pedidos', 'sem-google', 'outra-pessoa', 'sem-conta', 'texto-invalido', 'termos', 'suspenso', 'falha'] as const).map((code) => accountFailure(new CloudError(code))),
      ...TERMS_SECTIONS.flatMap(({ titulo, paragrafos }) => [titulo, ...paragrafos]),
    ]
    expect(texts.flatMap((text) => copyProblems(text, { min: 4, max: 260 }))).toEqual([])
  })
})
