import { expect, it } from 'vitest'
import { fitInside } from './shrinkPhoto'

it('diminui a foto grande sem deformar, e não estica a pequena', () => {
  expect(fitInside(4000, 3000)).toEqual([1600, 1200])
  expect(fitInside(3000, 4000)).toEqual([1200, 1600])
  expect(fitInside(800, 600)).toEqual([800, 600])
})
