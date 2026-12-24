import { describe, expect, it } from 'vitest'
import { faceOf } from './artLight'
import { DEVOTION_OPTIONS } from './devotions'

const FILES = new Set(Object.keys(import.meta.glob('/public/imagens/rostos/*.webp')).map((path) => path.replace('/public', '')))

describe('miniaturas da tela de devoção', () => {
  it('todo santo com pintura tem o rosto recortado', () => {
    const missing = DEVOTION_OPTIONS.flatMap(({ arte }) => (arte && !FILES.has(faceOf(arte)) ? [faceOf(arte)] : []))
    expect(missing).toEqual([])
  })
})
