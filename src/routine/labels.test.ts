import { describe, expect, it } from 'vitest'
import { momentSky } from './labels'

const at = (hora: string) => momentSky({ ligado: true, hora, dias: [0] })

describe('céu de cada momento', () => {
  it('acompanha a hora escolhida', () => {
    expect(at('07:00')).toBe('aurora')
    expect(at('12:00')).toBe('dia')
    expect(at('17:30')).toBe('ocaso')
    expect(at('21:30')).toBe('noite')
  })
})
