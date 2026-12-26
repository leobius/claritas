import { useEffect, useRef, type RefObject } from 'react'

const SETTLED_MS = 180
const SLACK = 24

function placeAt(root: HTMLElement): string | undefined {
  const places = [...root.querySelectorAll<HTMLElement>('[data-place]')]
  if (places.length === 0) return undefined
  const line = Number.parseFloat(getComputedStyle(places[0]).scrollMarginTop) + SLACK
  return (places.findLast((place) => place.getBoundingClientRect().top <= line) ?? places[0]).dataset.place
}

export function usePlaceInView(root: RefObject<HTMLElement | null>, onPlace: (place: string) => void): void {
  const latest = useRef(onPlace)
  useEffect(() => {
    latest.current = onPlace
  })
  useEffect(() => {
    let timer: number | undefined
    const look = () => {
      const place = root.current && placeAt(root.current)
      if (place) latest.current(place)
    }
    const onScroll = () => {
      window.clearTimeout(timer)
      timer = window.setTimeout(look, SETTLED_MS)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('scroll', onScroll)
    }
  }, [root])
}
