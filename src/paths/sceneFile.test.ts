import { describe, expect, it } from 'vitest'
import { sceneFile } from './sceneFile'
import type { PathScene } from './types'

const SCENES: readonly PathScene[] = ['porta', 'nave', 'banco', 'povo', 'altar', 'leitura', 'comunhao', 'saida', 'sacrario', 'lamparina', 'confissao', 'noite']
const FILES = Object.keys(import.meta.glob('/public/imagens/cenas/**/*.webp')).map((path) => path.replace('/public', ''))
const DAYS = ['2026-12-13', '2026-12-23', '2026-12-25', '2026-12-26', '2027-01-12', '2027-11-02'] as const

describe('imagens paradas da Igreja', () => {
  it('onde a casula ou o pano do altar aparecem, a imagem segue a cor do dia', () => {
    expect(sceneFile('altar', '2026-12-23')).toBe('/imagens/cenas/roxo/altar.webp')
    expect(sceneFile('altar', '2026-12-25')).toBe('/imagens/cenas/branco/altar.webp')
    expect(sceneFile('comunhao', '2027-01-12')).toBe('/imagens/cenas/verde/comunhao.webp')
  })

  it('onde a cor não aparece, a imagem é uma só', () => {
    expect(sceneFile('banco', '2026-12-23')).toBe(sceneFile('banco', '2027-01-12'))
  })

  it('todas as imagens existem, em todas as cores', () => {
    DAYS.forEach((day) => SCENES.forEach((scene) => expect(FILES, `${scene} ${day}`).toContain(sceneFile(scene, day))))
  })
})
