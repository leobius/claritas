import { describe, expect, it } from 'vitest'
import { paintingOf } from '../../content/artLight'
import { saintById } from '../../saints'
import { coverOf } from '../../saints/encontros'
import { FIRST_LIVES } from './lives'

describe('as três vidas da entrada', () => {
  it('têm santo, capa e rosto', () => {
    for (const id of FIRST_LIVES) {
      const saint = saintById(id)
      expect(coverOf(id), id).toBeDefined()
      expect(saint && paintingOf(saint), id).toBeDefined()
    }
  })
})
