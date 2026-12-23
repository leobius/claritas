import { useCallback, useEffect, useRef, useState } from 'react'
import { artLight } from '../../content/artLight'
import { dayCard } from '../../content/dayCard'
import type { ArtImage } from '../../content/images'
import { heroFrame } from '../../home/heroFrame'
import type { LiturgicalDay } from '../../liturgy/types'
import { RoseWindow } from '../ui/RoseWindow'

const CROSSFADE_MS = 480

function FramedArt({ art }: { readonly art: ArtImage }) {
  const ref = useRef<HTMLImageElement>(null)
  const frame = useCallback(() => {
    const image = ref.current
    if (!image || image.naturalWidth === 0 || image.clientWidth === 0) return
    const natural = { width: image.naturalWidth, height: image.naturalHeight }
    const box = { width: image.clientWidth, height: image.clientHeight }
    image.style.objectPosition = heroFrame(natural, box, artLight(art).foco)
  }, [art])
  useEffect(() => {
    if (!ref.current || !('ResizeObserver' in window)) return
    const observer = new ResizeObserver(frame)
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [frame])
  return <img ref={ref} src={art.arquivo} alt="" style={{ objectPosition: art.posicao }} onLoad={frame} />
}

function Layer({ day }: { readonly day: LiturgicalDay }) {
  const { arte } = dayCard(day)
  return arte ? <FramedArt key={arte.arquivo} art={arte} /> : <RoseWindow seed={day.key} color={day.color} />
}

export function DayArt({ day }: { readonly day: LiturgicalDay }) {
  const [settled, setSettled] = useState(day)
  useEffect(() => {
    const timer = setTimeout(() => setSettled(day), CROSSFADE_MS)
    return () => clearTimeout(timer)
  }, [day])
  return (
    <div className="day-art" aria-hidden="true">
      {settled.key !== day.key && (
        <div key={settled.key} className="day-art-layer">
          <Layer day={settled} />
        </div>
      )}
      <div key={day.key} className={settled.key === day.key ? 'day-art-layer' : 'day-art-layer is-entering'}>
        <Layer day={day} />
      </div>
    </div>
  )
}
