import { useEffect, useSyncExternalStore } from 'react'
import { wallStore } from '../../wall/store'

const SHOWN_MS = 6000

export function WallNotice() {
  const { notice } = useSyncExternalStore(wallStore.subscribe, wallStore.read, wallStore.read)
  useEffect(() => {
    if (!notice) return
    const timer = window.setTimeout(() => wallStore.tell(''), SHOWN_MS)
    return () => window.clearTimeout(timer)
  }, [notice])
  return (
    <div className="wall-notice" role="status">
      {notice && <p>{notice}</p>}
    </div>
  )
}
