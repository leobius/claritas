import { describe, expect, it } from 'vitest'
import { SAINTS } from '../saints'
import { faceOf, focusOf, lightOf, paintingOf } from './artLight'
import { GOSPEL_ART } from './art/evangelhos'
import { IMAGES } from './images'

const FACE_FILES = new Set(Object.keys(import.meta.glob('/public/imagens/rostos/*.webp')))
const EVERY_ART = [...Object.values(IMAGES), ...Object.values(GOSPEL_ART)]

describe('luz e foco das pinturas', () => {
  it('toda pintura tem foco, três cores de luz e o rosto recortado', () => {
    for (const art of EVERY_ART) {
      expect(focusOf(art), art.arquivo).toMatch(/^\d{1,3}% \d{1,3}%$/)
      expect(Object.values(lightOf(art)), art.arquivo).toHaveLength(3)
      expect(FACE_FILES.has(`/public${faceOf(art)}`), faceOf(art)).toBe(true)
    }
  })

  it('encontra a pintura do santo pela página ou pela celebração', () => {
    const [withArt] = SAINTS.filter((saint) => IMAGES[saint.id])
    expect(paintingOf(withArt)).toBe(IMAGES[withArt.id])
    expect(paintingOf({ ...withArt, id: 'sem-pintura', celebrationIds: [] })).toBeUndefined()
  })
})
