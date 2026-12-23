import { describe, expect, it } from 'vitest'
import { saintById } from '../../saints'
import { loadStories } from '../../saints/encontros'
import { storySteps } from './storySteps'

describe('passos da história', () => {
  it('vai das cenas à oração e termina com um gesto e outra pessoa', async () => {
    const saint = saintById('santa-monica')
    const story = (await loadStories()).get('santa-monica')
    if (!saint || !story) throw new Error('Santa Mônica precisa existir')
    const steps = storySteps(saint, { ...story, frase: { texto: 'Uma frase', fonte: 'Confissões' } })
    expect(steps.map((step) => step.tipo)).toEqual([...story.cenas.map(() => 'cena'), 'frase', 'oracao', 'fim'])
  })

  it('sem frase nem oração, passa direto ao fim', async () => {
    const saint = saintById('santa-monica')
    const story = (await loadStories()).get('santa-monica')
    if (!saint || !story) throw new Error('Santa Mônica precisa existir')
    const steps = storySteps({ ...saint, oracao: undefined }, { ...story, frase: null })
    expect(steps.map((step) => step.tipo)).toEqual([...story.cenas.map(() => 'cena'), 'fim'])
  })
})
