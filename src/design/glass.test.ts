import { describe, expect, it } from 'vitest'
import { glassPanes, paneProgress, type Pane } from './glass'

function area({ corners }: Pane): number {
  const doubled = corners.reduce((sum, [x, y], index) => {
    const [nextX, nextY] = corners[(index + 1) % corners.length] ?? [x, y]
    return sum + x * nextY - nextX * y
  }, 0)
  return Math.abs(doubled) / 2
}

const OPTIONS = { seed: 'santa-monica', aspect: 0.8, count: 90, focus: { x: 0.5, y: 0.3 } }

describe('vidros do vitral', () => {
  it('cobrem a janela inteira, sem buraco e sem sobra', () => {
    const panes = glassPanes(OPTIONS)
    expect(panes.length).toBe(OPTIONS.count)
    expect(panes.reduce((sum, pane) => sum + area(pane), 0)).toBeCloseTo(1, 6)
    for (const [x, y] of panes.flatMap((pane) => pane.corners)) {
      expect(x).toBeGreaterThanOrEqual(0)
      expect(x).toBeLessThanOrEqual(1)
      expect(y).toBeGreaterThanOrEqual(0)
      expect(y).toBeLessThanOrEqual(1)
    }
  })

  it('o mesmo santo tem sempre o mesmo vitral', () => {
    expect(glassPanes(OPTIONS)).toEqual(glassPanes(OPTIONS))
    expect(glassPanes({ ...OPTIONS, seed: 'santo-agostinho' })).not.toEqual(glassPanes(OPTIONS))
  })

  it('os vidros são menores perto do rosto', () => {
    const panes = glassPanes({ ...OPTIONS, count: 140 })
    const distance = ({ center }: Pane) => Math.hypot(center.x - OPTIONS.focus.x, (center.y - OPTIONS.focus.y) / OPTIONS.aspect)
    const mean = (list: readonly Pane[]) => list.reduce((sum, pane) => sum + area(pane), 0) / list.length
    const sorted = panes.toSorted((a, b) => distance(a) - distance(b))
    expect(mean(sorted.slice(0, 40))).toBeLessThan(mean(sorted.slice(-40)))
  })

  it('a luz começa no toque e chega por último ao vidro mais distante', () => {
    const touch = { x: 0.1, y: 0.9 }
    const [near, far] = [{ x: 0.12, y: 0.88 }, { x: 0.95, y: 0.05 }]
    expect(paneProgress(near, touch, 0)).toBe(0)
    expect(paneProgress(near, touch, 0.4)).toBeGreaterThan(paneProgress(far, touch, 0.4))
    expect(paneProgress(near, touch, 1)).toBe(1)
    expect(paneProgress(far, touch, 1)).toBe(1)
  })
})
