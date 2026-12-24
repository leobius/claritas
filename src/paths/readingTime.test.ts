import { describe, expect, it } from 'vitest'
import { PATHS } from './index'
import { readingMinutes } from './readingTime'

describe('duração de um caminho', () => {
  it('todo caminho cabe em poucos minutos', () => {
    PATHS.forEach((path) => {
      expect(readingMinutes(path), path.id).toBeGreaterThanOrEqual(1)
      expect(readingMinutes(path), path.id).toBeLessThanOrEqual(6)
    })
  })

  it('conta também o que a pessoa vai dizer e as notas', () => {
    const [path] = PATHS
    const long = Array.from({ length: 1700 }, () => 'palavra').join(' ')
    const longer = { ...path, passos: [{ titulo: 'Um', texto: 'a', dizer: long }] }
    expect(readingMinutes(longer)).toBeGreaterThanOrEqual(10)
  })
})
