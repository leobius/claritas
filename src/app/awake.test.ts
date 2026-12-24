import { describe, expect, it } from 'vitest'
import { createAwake } from './awake'

function screen() {
  const told: boolean[] = []
  return { told, hold: createAwake((on) => told.push(on)) }
}

const settled = () => Promise.resolve()

describe('tela acesa', () => {
  it('quando a voz termina, a tela continua acesa para a oração que segue aberta', async () => {
    const { told, hold } = screen()
    const leavePrayer = hold()
    const leaveVoice = hold()
    await settled()
    leaveVoice()
    await settled()
    expect(told).toEqual([true])
    leavePrayer()
    await settled()
    expect(told).toEqual([true, false])
  })

  it('trocar de página não solta a tela no meio', async () => {
    const { told, hold } = screen()
    const leaveFirst = hold()
    await settled()
    leaveFirst()
    hold()
    await settled()
    expect(told).toEqual([true])
  })

  it('soltar duas vezes conta uma só', async () => {
    const { told, hold } = screen()
    const leave = hold()
    hold()
    leave()
    leave()
    await settled()
    expect(told).toEqual([true])
  })
})
