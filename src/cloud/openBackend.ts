import { Capacitor } from '@capacitor/core'
import type { Backend } from './backend'
import { readConfig } from './config'
import { httpBackend, type HttpOptions } from './httpBackend'
import { simulatedBackend } from './simulatedBackend'

export function openBackend(options: HttpOptions): Backend | null {
  if (import.meta.env.MODE === 'simulada') return simulatedBackend()
  if (Capacitor.getPlatform() === 'ios') return null
  const config = readConfig(import.meta.env)
  return config && httpBackend(config, options)
}
