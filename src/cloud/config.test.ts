import { describe, expect, it } from 'vitest'
import { readConfig } from './config'

const ENV = {
  VITE_API_URL: 'https://api.exemplo.com/',
  VITE_FIREBASE_API_KEY: 'chave',
  VITE_FIREBASE_AUTH_DOMAIN: 'exemplo.firebaseapp.com',
  VITE_FIREBASE_PROJECT_ID: 'exemplo',
  VITE_FIREBASE_APP_ID: '1:1:web:1',
}

describe('configuração da nuvem', () => {
  it('lê os endereços, sem a barra do fim', () => {
    expect(readConfig(ENV)).toEqual({ apiUrl: 'https://api.exemplo.com', firebase: { apiKey: 'chave', authDomain: 'exemplo.firebaseapp.com', projectId: 'exemplo', appId: '1:1:web:1' } })
  })

  it('fica desligada enquanto faltar qualquer valor ou se o endereço não for seguro', () => {
    expect(readConfig({})).toBeNull()
    for (const key of Object.keys(ENV)) expect(readConfig({ ...ENV, [key]: ' ' }), key).toBeNull()
    expect(readConfig({ ...ENV, VITE_API_URL: 'http://api.exemplo.com' })).toBeNull()
  })
})
