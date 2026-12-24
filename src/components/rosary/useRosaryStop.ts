import { useEffect, useState } from 'react'
import { useApp } from '../../app/context'
import { largeMysteryArt } from '../../content/learn/mysteryArt'
import { rosaryWalk } from '../../content/learn/rosaryWalk'
import { ROSARY_MYSTERIES } from '../../prayers'
import { recentStop } from '../../storage/rosaryStop'
import { rosaryView, stopTitle } from './rosaryView'

const LOOK_MS = 60_000

export function useRosaryStop() {
  const { rosaryStop } = useApp()
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const look = () => setNow(Date.now())
    const soon = setTimeout(look)
    const timer = setInterval(look, LOOK_MS)
    return () => {
      clearTimeout(soon)
      clearInterval(timer)
    }
  }, [])
  const stop = recentStop(rosaryStop, Math.max(now, rosaryStop?.em ?? 0))
  const set = ROSARY_MYSTERIES.find(({ id }) => id === stop?.conjunto)
  if (!stop || !set) return undefined
  const walk = rosaryWalk(set)
  if (stop.passo >= walk.length) return undefined
  return { set, passo: stop.passo, title: stopTitle(walk, stop.passo), art: largeMysteryArt(set.id, rosaryView(walk, stop.passo).mystery) }
}
