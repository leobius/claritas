import { describe, expect, it } from 'vitest'
import { APP_INVITE } from './appLinks'
import { shareMessage } from './shareMessage'

describe('shareMessage', () => {
  it('leva só o convite com o link para baixar o app', () => {
    expect(shareMessage()).toBe(APP_INVITE)
    expect(shareMessage()).not.toMatch(/Fonte/)
  })
})
