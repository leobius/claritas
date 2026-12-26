import { describe, expect, it } from 'vitest'
import { copyProblems } from '../text/copyCheck'
import { licenseLink, WORD_IMAGES } from './images'
import { wordById } from './index'

const FILES = Object.keys(import.meta.glob('/public/imagens/glossario/*')).map((path) => path.replace('/public', ''))
const FREE = /(Domínio público|CC0|CC BY(-SA)? \d\.\d)\./
const entries = Object.entries(WORD_IMAGES)

describe('imagens do glossário', () => {
  it('cada imagem é de uma palavra que existe, e o arquivo leva o nome dela', () => {
    entries.forEach(([id, { src }]) => {
      expect(wordById(id), id).toBeDefined()
      expect(src).toBe(`/imagens/glossario/${id}.webp`)
    })
  })

  it('todo arquivo existe e nenhum sobra na pasta', () => {
    expect(FILES.toSorted()).toEqual(entries.map(([, { src }]) => src).toSorted())
  })

  it('formato entre deitado e em pé, para nunca tomar a tela', () => {
    entries.forEach(([id, { largura, altura }]) => {
      expect(largura, id).toBe(720)
      expect(largura / altura, id).toBeGreaterThan(0.74)
      expect(largura / altura, id).toBeLessThan(1.35)
    })
  })

  it('diz o que se vê e de quem é, no padrão da casa', () => {
    const problems = entries.flatMap(([, { alt, credito }]) => [
      ...copyProblems(alt, { min: 30, max: 90 }),
      ...copyProblems(credito, { min: 10, max: 130 }),
    ])
    expect(problems).toEqual([])
  })

  it('licença livre, com a origem e, quando a licença pede, o endereço dela', () => {
    entries.forEach(([id, { credito, fonte }]) => {
      expect(credito, id).toMatch(FREE)
      expect(fonte, id).toMatch(/^https:\/\/\S+$/)
      expect(Boolean(licenseLink(credito)), id).toBe(credito.includes('CC BY'))
    })
    expect(licenseLink('Foto de alguém. CC BY-SA 3.0.')).toBe('https://creativecommons.org/licenses/by-sa/3.0/deed.pt-br')
  })
})
