import { describe, expect, it } from 'vitest'
import type { GuidedPath } from '../../paths/types'
import { pathViews } from './pathScreens'

const PATH: GuidedPath = {
  id: 'voltar',
  titulo: 'Voltar',
  chamada: 'Faz tempo',
  abertura: { titulo: 'Abertura', texto: 'Começo', cena: 'porta' },
  passos: [
    { titulo: 'Um', texto: 'a' },
    { titulo: 'Dois', texto: 'b', cena: 'altar', dizer: 'Senhor' },
    { titulo: 'Três', texto: 'c' },
  ],
  fim: { titulo: 'Fim', texto: 'd', acoes: [] },
  fontes: [],
}

describe('telas de um caminho', () => {
  it('abre, passa por cada passo e fecha, e a cena fica até a próxima aparecer', () => {
    const views = pathViews(PATH)
    expect(views.map((view) => view.titulo)).toEqual(['Abertura', 'Um', 'Dois', 'Três', 'Fim'])
    expect(views.map((view) => view.cena)).toEqual(['porta', 'porta', 'altar', 'altar', 'altar'])
    expect(views[2].dizer).toBe('Senhor')
  })
})
