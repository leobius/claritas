import { describe, expect, it, vi } from 'vitest'
import { CloudError } from './errors'
import { toCloudError } from './firebaseErrors'

describe('erros do login', () => {
  it('traduz os códigos do Firebase', () => {
    expect(toCloudError({ code: 'auth/wrong-password' }).code).toBe('senha-errada')
    expect(toCloudError({ code: 'auth/invalid-credential' }).code).toBe('senha-errada')
    expect(toCloudError({ code: 'auth/requires-recent-login' }).code).toBe('login-antigo')
    expect(toCloudError({ code: 'auth/network-request-failed' }).code).toBe('sem-rede')
  })

  it('entende pela mensagem o que a janela do Google devolve sem código', () => {
    expect(toCloudError(new Error('activity is cancelled by the user.')).code).toBe('cancelado')
    expect(toCloudError(new Error('No credentials available')).code).toBe('sem-google')
  })

  it('deixa passar o que já é nosso e registra o desconhecido', () => {
    const ours = new CloudError('sem-conta')
    expect(toCloudError(ours)).toBe(ours)
    const log = vi.spyOn(console, 'error').mockImplementation(() => undefined)
    expect(toCloudError(new Error('estranho')).code).toBe('falha')
    expect(log).toHaveBeenCalledOnce()
    log.mockRestore()
  })
})
