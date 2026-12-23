import { describe, expect, it } from 'vitest'
import capacitor from '../../capacitor.config'
import { PLAY_STORE_URL, PRIVACY_URL } from './appLinks'

describe('links do app', () => {
  it('a página da loja usa o identificador do pacote', () => {
    expect(new URL(PLAY_STORE_URL).searchParams.get('id')).toBe(capacitor.appId)
  })

  it('a política de privacidade fica num endereço seguro do estúdio', () => {
    const url = new URL(PRIVACY_URL)
    expect(url.protocol).toBe('https:')
    expect(url.pathname).toBe('/claritas/privacidade')
  })
})
