import { LITURGICAL } from './carols'
import type { TrackPlayer } from './engine'
import type { Track } from './types'

type Session = typeof import('@capgo/capacitor-media-session').MediaSession
type Task = (session: Session) => Promise<void>

export const SYSTEM_SKIP_S = 30

const MS = 1000

interface SystemAction {
  readonly seekTime?: number | null
  readonly seekOffset?: number
}

let opened: Promise<{ readonly plugin: Session } | null> | null = null

function openSession(): Promise<{ readonly plugin: Session } | null> {
  opened ??= import('@capgo/capacitor-media-session').then((m) => ({ plugin: m.MediaSession })).catch(() => null)
  return opened
}

const tellSystem = (task: Task) =>
  void openSession()
    .then((holder) => (holder ? task(holder.plugin) : undefined))
    .catch(() => undefined)

export function freshPlace(seconds: number, last: number): number {
  const ms = Math.floor(seconds * MS)
  if (ms !== last) return ms
  return ms > 0 ? ms - 1 : 1
}

const metadataOf = ({ titulo, interprete, genero }: Track) => ({ title: titulo, artist: interprete, album: `Claritas · ${genero ?? LITURGICAL}` })

async function answer(session: Session, player: TrackPlayer): Promise<void> {
  const skip = (direction: 1 | -1) => (action: SystemAction) => player.skip(direction * (action.seekOffset ?? SYSTEM_SKIP_S))
  await session.setActionHandler({ action: 'play' }, () => player.resume())
  await session.setActionHandler({ action: 'pause' }, () => player.pause())
  await session.setActionHandler({ action: 'stop' }, () => player.stop())
  await session.setActionHandler({ action: 'seekto' }, ({ seekTime }) => {
    if (typeof seekTime === 'number') player.seekTo(seekTime)
  })
  await session.setActionHandler({ action: 'seekbackward' }, skip(-1))
  await session.setActionHandler({ action: 'seekforward' }, skip(1))
}

export function connectLockScreen(player: TrackPlayer, tell: (task: Task) => void = tellSystem): () => void {
  let shown: Track | null = null
  let last = -1

  const tellPlace = () => {
    const { place, length } = player.clock()
    if (!player.state().current || length <= 0) return
    last = freshPlace(place, last)
    const position = last / MS
    tell((session) => session.setPositionState({ duration: length, position, playbackRate: 1 }))
  }

  const tellState = () => {
    const { current, status } = player.state()
    const isNew = current !== null && current !== shown
    shown = current
    if (!current) return tell((session) => session.setPlaybackState({ playbackState: 'none' }))
    if (isNew) tell((session) => session.setMetadata(metadataOf(current)))
    tellPlace()
    const isOn = status === 'playing' || status === 'loading'
    tell((session) => session.setPlaybackState({ playbackState: isOn ? 'playing' : 'paused' }))
  }

  tell((session) => answer(session, player))
  const leave = [player.onState(tellState), player.onJump(tellPlace)]
  return () => leave.forEach((stop) => stop())
}
