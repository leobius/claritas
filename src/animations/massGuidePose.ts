import { SEATS, assemblyAt, neighborsOf } from './assembly'
import { vec, type BodyPose } from './body'
import { cutFade, cycleFade, drift, shotAt, type Choreography, type Frame, type Item, type NeighborPose } from './choreography'
import { MAIN_TIMES, communion } from './communionPose'
import { planWalk } from './gait'
import { faithfulBow, faithfulHands } from './mass/faithful'
import { MOVES } from './mass/moves'
import { AMBO_BOOK, BOOK, PROCESSIONAL, SPOTS, altarItems, glowOf, priestAt, serverAt, standAt, walker, type Arms } from './mass/priest'
import { STAGES, type Cut, type Gesture, type MassStage, type PewPosture } from './mass/stages'
import { clamp, wrap } from './motion'
import { KNEEL, PEW_X, ROW_Z, SIT, STAND, bodyInPew, mixPosture, type Posture } from './pewPoses'

export { STAGES } from './mass/stages'

const POSTURE_START = 0.3
const POSTURE_SECONDS = 1.3
const STAGE_FADE = 0.35
const SWAY = 0.22
const COMMUNION_FROM = MAIN_TIMES.bow - 2.4
const COMMUNION_TO = MAIN_TIMES.cut - 0.2
const CLOSE_UPS: readonly string[] = ['rosto', 'banco']
const ALTAR_STAGES = { from: 'apresentacao-das-oferendas', to: 'comunhao' } as const
const KNEELING_SERVER: readonly string[] = ['oracao-eucaristica', 'consagracao']

interface PlacedCut {
  readonly cut: Cut
  readonly start: number
  readonly end: number
}

export interface StageWindow {
  readonly stage: MassStage
  readonly index: number
  readonly start: number
  readonly end: number
  readonly cuts: readonly PlacedCut[]
}

function placeCuts(cuts: readonly Cut[], start: number): readonly PlacedCut[] {
  return cuts.reduce<readonly PlacedCut[]>((placed, cut) => {
    const from = placed.at(-1)?.end ?? start
    return [...placed, { cut, start: from, end: from + cut.segundos }]
  }, [])
}

export const WINDOWS: readonly StageWindow[] = STAGES.reduce<readonly StageWindow[]>((windows, stage, index) => {
  const start = windows.at(-1)?.end ?? 0
  const cuts = placeCuts(stage.cortes, start)
  const end = stage.comunhao ? start + COMMUNION_TO - COMMUNION_FROM : (cuts.at(-1)?.end ?? start)
  return [...windows, { stage, index, start, end, cuts }]
}, [])

export const DURATION = WINDOWS[WINDOWS.length - 1].end

export function stageIndexAt(seconds: number): number {
  const t = wrap(seconds, DURATION)
  const found = WINDOWS.findIndex((w) => t < w.end)
  return found === -1 ? WINDOWS.length - 1 : found
}

const windowAt = (t: number): StageWindow => WINDOWS[stageIndexAt(t)]
const cutAt = (w: StageWindow, t: number): PlacedCut => w.cuts.find((c) => t < c.end) ?? w.cuts[w.cuts.length - 1]
const gestureOf = ({ cut }: PlacedCut): Gesture => cut.gesto ?? 'juntas'
const indexOf = (id: string) => STAGES.findIndex((s) => s.id === id)
const isAltarReady = (index: number) => index >= indexOf(ALTAR_STAGES.from) && index <= indexOf(ALTAR_STAGES.to)

const POSTURES: Readonly<Record<PewPosture, Posture>> = { 'de pé': STAND, sentado: SIT, 'de joelhos': KNEEL }

const previousPosture = (w: StageWindow): Posture => (w.index === 0 ? STAND : POSTURES[STAGES[w.index - 1].postura])

function gestureClock(w: StageWindow, t: number): number {
  const closeUp = w.cuts.find(({ cut }) => CLOSE_UPS.includes(cut.plano))
  return closeUp ? t - closeUp.start : -1
}

function faithfulAt(w: StageWindow, t: number): BodyPose {
  const base = mixPosture(previousPosture(w), POSTURES[w.stage.postura], clamp(0, 1, (t - w.start - POSTURE_START) / POSTURE_SECONDS))
  const clock = gestureClock(w, t)
  const bow = faithfulBow(w.stage.fiel, clock)
  const quiet = w.stage.id === 'acao-de-gracas' ? 0.14 : 0
  return bodyInPew({ ...base, torso: base.torso + bow.torso, head: base.head + bow.head + quiet }, ROW_Z, PEW_X, faithfulHands(w.stage.fiel, clock))
}

function neighborsAt(w: StageWindow, t: number): readonly NeighborPose[] {
  const clock = gestureClock(w, t)
  return assemblyAt(
    SEATS,
    previousPosture(w),
    POSTURES[w.stage.postura],
    t - w.start - POSTURE_START,
    POSTURE_SECONDS,
    (i) => faithfulHands(w.stage.fiel, clock - SEATS[i].delay),
    faithfulBow(w.stage.fiel, clock).head,
  )
}

const CARRY: Arms = { left: vec(0.07, 0.2, 0.33), right: vec(-0.07, 0.2, 0.33), head: 0.1 }
const OFFERING = planWalk(-5, 0.9, -0.8, 0.8)

function offering(w: StageWindow, t: number): { readonly bodies: readonly [BodyPose | null, BodyPose | null]; readonly items: readonly Item[] } {
  if (!w.stage.ofertas || t >= w.cuts[0].end) return { bodies: [null, null], items: [] }
  const local = t - w.start
  return {
    bodies: [walker(OFFERING, local, 0, { x: -0.29, z: 0 }, CARRY), walker(OFFERING, local, 0, { x: 0.29, z: 0.04 }, CARRY)],
    items: [
      { name: 'ambula', actor: 2, at: vec(0, -0.03, 0.03) },
      { name: 'galhetas', actor: 4, at: vec(0, 0.02, 0.04) },
    ],
  }
}

function lectorAt(w: StageWindow): BodyPose | null {
  return w.stage.leitor ? standAt(SPOTS.ambao.x, SPOTS.ambao.z, Math.PI, BOOK) : null
}

function communionFrame(w: StageWindow, t: number, seconds: number): Frame {
  const inner = communion.frame(COMMUNION_FROM + (t - w.start))
  const [main, woman, priest] = inner.actors
  return {
    ...inner,
    actors: [main, priest, woman, null, null],
    assembly: assemblyAt(SEATS, KNEEL, KNEEL, 1, 1),
    shot: { ...inner.shot, position: drift(inner.shot.position, seconds, SWAY) },
  }
}

export function massFrameAt(seconds: number, vestment?: string): Frame {
  const t = wrap(seconds, DURATION)
  const w = windowAt(t)
  const fade = Math.max(cycleFade(t, DURATION), cutFade(t, w.start, STAGE_FADE), cutFade(t, w.end, STAGE_FADE))
  if (w.stage.comunhao) return { ...communionFrame(w, t, seconds), fade, vestment }
  const current = cutAt(w, t)
  const gesture = gestureOf(current)
  const local = t - current.start
  const server = serverAt(gesture, KNEELING_SERVER.includes(w.stage.id), local)
  const gifts = offering(w, t)
  const shot = shotAt(MOVES[current.cut.plano], local / current.cut.segundos)
  return {
    actors: [faithfulAt(w, t), priestAt(gesture, w.stage.spot, local, current.start > w.start), lectorAt(w) ?? gifts.bodies[0], server.body, gifts.bodies[1]],
    assembly: neighborsAt(w, t),
    items: [AMBO_BOOK, ...(server.cross ? [PROCESSIONAL] : []), ...(isAltarReady(w.index) ? altarItems(gesture, local) : []), ...gifts.items],
    shot: { ...shot, position: drift(shot.position, seconds, SWAY) },
    glow: glowOf(gesture, local),
    fade,
    vestment,
  }
}

function captionFor(seconds: number): string {
  const t = wrap(seconds, DURATION)
  const w = windowAt(t)
  if (w.stage.comunhao) return w.stage.acao
  return cutAt(w, t).cut.texto ?? w.stage.acao
}

export function stillAt(seconds: number): number {
  const w = windowAt(wrap(seconds, DURATION))
  if (w.stage.comunhao) return w.start + (MAIN_TIMES.receive - COMMUNION_FROM) - 0.3
  const { start, cut } = cutAt(w, wrap(seconds, DURATION))
  return start + Math.min(3.1, cut.segundos * 0.6)
}

export function massGuide(vestment?: string): Choreography {
  return {
    id: 'missa',
    duration: DURATION,
    staticTime: stillAt(0),
    cast: ['faithful', 'celebrant', 'woman', 'server', 'faithful'],
    looks: { 2: 'leitora', 4: 'jovem' },
    assembly: neighborsOf(SEATS),
    frame: (seconds) => massFrameAt(seconds, vestment),
    caption: captionFor,
    stillAt,
    chapters: WINDOWS.map((w) => w.start),
  }
}
