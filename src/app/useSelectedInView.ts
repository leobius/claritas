import { useLayoutEffect, useRef, type RefObject } from 'react'

export function centeredScroll(row: number, itemStart: number, itemWidth: number): number {
  return Math.max(0, Math.round(itemStart + itemWidth / 2 - row / 2))
}

export function useSelectedInView<T extends HTMLElement>(selected: string | number): RefObject<T | null> {
  const row = useRef<T>(null)
  useLayoutEffect(() => {
    const list = row.current
    const item = list?.querySelector<HTMLElement>('[aria-pressed="true"]')
    if (!list || !item || list.scrollWidth <= list.clientWidth) return
    const start = item.getBoundingClientRect().left - list.getBoundingClientRect().left + list.scrollLeft
    list.scrollLeft = centeredScroll(list.clientWidth, start, item.offsetWidth)
  }, [selected])
  return row
}
