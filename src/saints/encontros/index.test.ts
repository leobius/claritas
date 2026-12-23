import { describe, expect, it } from 'vitest'
import { SAINTS } from '..'
import { COVERS, coverOf, coversInGroup, doorOf, isSituation, loadStories, matchesFor } from '.'
import { SITUATION_IDS, TRAIT_IDS } from './types'

describe('capas dos santos', () => {
  it('todo santo do app tem uma capa, e só uma', () => {
    expect(COVERS.map((cover) => cover.id).sort()).toEqual(SAINTS.map((saint) => saint.id).sort())
    expect(coverOf('luis-e-zelia-martin')?.marcas).toHaveLength(3)
    expect(coverOf('nao-existe')).toBeUndefined()
  })

  it('a porta traz quem viveu aquilo, com o fato que prova', () => {
    for (const id of SITUATION_IDS) {
      for (const { cover, fato } of matchesFor(id)) {
        expect(cover.situacoes, `${id}: ${cover.id}`).toContainEqual({ id, fato })
      }
    }
    for (const id of TRAIT_IDS) {
      for (const { cover, fato } of matchesFor(id)) expect(cover.jeitos, `${id}: ${cover.id}`).toContainEqual({ id, fato })
    }
  })

  it('os primeiros escolhidos para a porta vêm na frente, sem repetir ninguém', () => {
    for (const id of [...SITUATION_IDS, ...TRAIT_IDS]) {
      const ids = matchesFor(id).map(({ cover }) => cover.id)
      expect(new Set(ids).size, id).toBe(ids.length)
      const first = (doorOf(id)?.primeiros ?? []).filter((saint) => ids.includes(saint))
      expect(ids.slice(0, first.length), id).toEqual(first)
    }
  })

  it('sabe separar o que a pessoa viveu do jeito dela', () => {
    expect(isSituation('duvida')).toBe(true)
    expect(isSituation('bom-humor')).toBe(false)
    expect(doorOf('nao-existe')).toBeUndefined()
  })

  it('junta os santos por grupo', () => {
    expect(coversInGroup('casados').map((cover) => cover.id)).toContain('luis-e-zelia-martin')
  })
})

describe('histórias dos santos', () => {
  it('todo santo tem a sua, com três ou quatro cenas', async () => {
    const stories = await loadStories()
    expect(stories.size).toBe(COVERS.length)
    for (const [id, story] of stories) {
      expect(story.cenas.length, id).toBeGreaterThanOrEqual(3)
      expect(story.cenas.length, id).toBeLessThanOrEqual(4)
    }
  })

  it('quem é ligado a outro santo aponta para uma página que existe', async () => {
    const known = new Set(SAINTS.map((saint) => saint.id))
    for (const [id, { laco }] of await loadStories()) {
      if (laco?.id) expect(known.has(laco.id), `${id} aponta para ${laco.id}`).toBe(true)
      expect(laco?.id, id).not.toBe(id)
    }
  })
})
