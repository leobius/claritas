import { ANKLE_HEIGHT, STAND_HIP, makeBody, mixVec, prayingHand, vec, type BodyPose, type Vec3 } from './body'
import { cutFade, cycleFade, drift, type Choreography, type Frame, type Shot } from './choreography'
import { MAIN_TIMES, communion } from './communionPose'
import { captionAt, clamp, easeInOut, wrap } from './motion'
import { KNEEL, PEW_X, ROW_Z, SIT, STAND, bodyInPew, mixPosture, type HandOverride, type Posture } from './pewPoses'
import { PLATFORM } from './sanctuaryModel'

export type PewPosture = 'de pé' | 'sentado' | 'de joelhos'
type Spot = 'altar' | 'cadeira' | 'ambao'
type ShotName = 'banco' | 'altar' | 'cadeira' | 'ambao'
type Gesture = 'juntas' | 'beijo' | 'saudacao' | 'orans' | 'leitura' | 'pregacao' | 'oferta' | 'epiclese' | 'elevacao' | 'doxologia' | 'fracao' | 'ostensao' | 'bencao'
type FaithfulGesture = 'cruz' | 'peito' | 'evangelho' | 'inclina' | 'paz'

export interface MassStage {
  readonly id: string
  readonly nome: string
  readonly postura: PewPosture
  readonly acao: string
  readonly spot: Spot
  readonly gesto: Gesture
  readonly shot: ShotName
  readonly leitor?: boolean
  readonly fiel?: FaithfulGesture
  readonly comunhao?: boolean
}

const S = (
  id: string,
  nome: string,
  postura: PewPosture,
  acao: string,
  spot: Spot,
  gesto: Gesture,
  shot: ShotName,
  extra: Partial<Pick<MassStage, 'leitor' | 'fiel' | 'comunhao'>> = {},
): MassStage => ({ id, nome, postura, acao, spot, gesto, shot, ...extra })

export const STAGES: readonly MassStage[] = [
  S('entrada', 'Procissão de entrada', 'de pé', 'O sacerdote chega ao altar, faz reverência e o beija', 'altar', 'beijo', 'altar'),
  S('sinal-da-cruz-e-saudacao', 'Sinal da cruz e saudação', 'de pé', '“O Senhor esteja convosco.” — “Ele está no meio de nós.”', 'cadeira', 'saudacao', 'cadeira', { fiel: 'cruz' }),
  S('ato-penitencial', 'Ato penitencial', 'de pé', 'Reconhecemos os nossos pecados diante de Deus', 'cadeira', 'juntas', 'cadeira', { fiel: 'peito' }),
  S('kyrie', 'Kyrie', 'de pé', 'Kyrie, eleison. Christe, eleison. Kyrie, eleison.', 'cadeira', 'juntas', 'cadeira'),
  S('gloria', 'Glória', 'de pé', 'Glória a Deus nas alturas, e paz na terra aos homens', 'cadeira', 'juntas', 'cadeira'),
  S('coleta', 'Oração do dia', 'de pé', '“Oremos.” O sacerdote reza de braços abertos', 'cadeira', 'orans', 'cadeira'),
  S('primeira-leitura', 'Primeira leitura', 'sentado', 'Um leitor proclama a Palavra no ambão', 'cadeira', 'juntas', 'ambao', { leitor: true }),
  S('salmo', 'Salmo responsorial', 'sentado', 'O salmista canta; o povo responde com o refrão', 'cadeira', 'juntas', 'ambao', { leitor: true }),
  S('segunda-leitura', 'Segunda leitura', 'sentado', '“Palavra do Senhor.” — “Graças a Deus.”', 'cadeira', 'juntas', 'ambao', { leitor: true }),
  S('aclamacao', 'Aclamação ao Evangelho', 'de pé', 'Aleluia! O sacerdote vai ao ambão', 'ambao', 'juntas', 'ambao'),
  S('evangelho', 'Evangelho', 'de pé', 'Pequenas cruzes na testa, nos lábios e no peito', 'ambao', 'leitura', 'ambao', { fiel: 'evangelho' }),
  S('homilia', 'Homilia', 'sentado', 'O sacerdote explica as leituras', 'ambao', 'pregacao', 'ambao'),
  S('credo', 'Creio', 'de pé', 'A fé da Igreja, em voz alta. Inclinamo-nos no “e se encarnou”', 'cadeira', 'juntas', 'cadeira', { fiel: 'inclina' }),
  S('oracao-dos-fieis', 'Oração dos fiéis', 'de pé', 'Preces pela Igreja, pelo mundo e pelos que sofrem', 'cadeira', 'juntas', 'ambao', { leitor: true }),
  S('apresentacao-das-oferendas', 'Apresentação das oferendas', 'sentado', 'O pão e o vinho são levados ao altar', 'altar', 'oferta', 'altar'),
  S('oracao-sobre-as-oferendas', 'Oração sobre as oferendas', 'de pé', '“Orai, irmãos…” Todos se levantam', 'altar', 'orans', 'altar'),
  S('prefacio', 'Prefácio', 'de pé', '“Corações ao alto!” — “O nosso coração está em Deus.”', 'altar', 'orans', 'altar'),
  S('santo', 'Santo', 'de pé', 'Santo, Santo, Santo, Senhor Deus do universo', 'altar', 'juntas', 'altar'),
  S('oracao-eucaristica', 'Oração Eucarística', 'de joelhos', 'O sacerdote estende as mãos sobre as oferendas', 'altar', 'epiclese', 'altar'),
  S('consagracao', 'Consagração', 'de joelhos', '“Isto é o meu Corpo.” O sacerdote eleva a Hóstia', 'altar', 'elevacao', 'altar'),
  S('doxologia', 'Doxologia final', 'de pé', 'Por Cristo, com Cristo, em Cristo… — Amém!', 'altar', 'doxologia', 'altar'),
  S('pai-nosso', 'Pai-Nosso', 'de pé', 'Pai nosso, que estais nos céus…', 'altar', 'orans', 'altar'),
  S('paz', 'Rito da paz', 'de pé', '“A paz do Senhor esteja sempre convosco.”', 'altar', 'saudacao', 'altar', { fiel: 'paz' }),
  S('cordeiro-de-deus', 'Cordeiro de Deus', 'de pé', 'O sacerdote parte a Hóstia enquanto se canta o Agnus Dei', 'altar', 'fracao', 'altar'),
  S('eis-o-cordeiro', 'Eis o Cordeiro de Deus', 'de joelhos', '“Senhor, eu não sou digno…”', 'altar', 'ostensao', 'altar'),
  S('comunhao', 'Comunhão', 'de pé', '“O Corpo de Cristo.” — “Amém.”', 'altar', 'juntas', 'altar', { comunhao: true }),
  S('acao-de-gracas', 'Ação de graças', 'de joelhos', 'Em silêncio, agradeça a Jesus que veio até você', 'cadeira', 'juntas', 'banco'),
  S('oracao-depois-da-comunhao', 'Oração depois da comunhão', 'de pé', '“Oremos.” A última oração', 'cadeira', 'orans', 'cadeira'),
  S('bencao', 'Bênção', 'de pé', 'O sacerdote abençoa: em nome do Pai, e do Filho e do Espírito Santo', 'altar', 'bencao', 'altar', { fiel: 'cruz' }),
  S('despedida', 'Despedida', 'de pé', '“Ide em paz.” — “Graças a Deus.” O sacerdote beija o altar', 'altar', 'beijo', 'altar'),
]

const PEW_SECONDS = 3.2
const GESTURE_PEW_SECONDS = 5.2
const ACTION_SECONDS = 4.6
const LONG_ACTION_SECONDS = 6.2
const SETTLE = 1.6
const COMMUNION_FROM = MAIN_TIMES.bow - 2.4
const COMMUNION_TO = MAIN_TIMES.cut - 0.2

interface Window {
  readonly stage: MassStage
  readonly index: number
  readonly start: number
  readonly pew: number
  readonly end: number
}

function pewSeconds(stage: MassStage): number {
  if (stage.comunhao) return 0
  return stage.fiel ? GESTURE_PEW_SECONDS : PEW_SECONDS
}

function actionSeconds(stage: MassStage): number {
  if (stage.comunhao) return COMMUNION_TO - COMMUNION_FROM
  return stage.gesto === 'elevacao' || stage.gesto === 'bencao' ? LONG_ACTION_SECONDS : ACTION_SECONDS
}

export const WINDOWS: readonly Window[] = STAGES.reduce<Window[]>((acc, stage, index) => {
  const start = acc.length === 0 ? 0 : acc[acc.length - 1].end
  const pew = start + pewSeconds(stage)
  return [...acc, { stage, index, start, pew, end: pew + actionSeconds(stage) }]
}, [])

export const DURATION = WINDOWS[WINDOWS.length - 1].end

export function stageIndexAt(seconds: number): number {
  const t = wrap(seconds, DURATION)
  const found = WINDOWS.findIndex((w) => t < w.end)
  return found === -1 ? WINDOWS.length - 1 : found
}

export function stageStart(index: number): number {
  return WINDOWS[clamp(0, WINDOWS.length - 1, index)].start
}

const POSTURES: Readonly<Record<PewPosture, Posture>> = { 'de pé': STAND, sentado: SIT, 'de joelhos': KNEEL }

function pewPostureAt(w: Window, t: number): Posture {
  const previous = w.index === 0 ? SIT : POSTURES[STAGES[w.index - 1].postura]
  const k = clamp(0, 1, (t - w.start - 0.3) / (SETTLE - 0.3))
  const posture = mixPosture(previous, POSTURES[w.stage.postura], k)
  return w.stage.postura === 'de joelhos' && w.stage.id === 'acao-de-gracas' ? { ...posture, head: 0.35 } : posture
}

type HandKeys = readonly (readonly [number, Vec3])[]

function pathAt(keys: HandKeys, t: number): Vec3 {
  if (t <= keys[0][0]) return keys[0][1]
  for (let i = 1; i < keys.length; i++) {
    if (t <= keys[i][0]) return mixVec(keys[i - 1][1], keys[i][1], easeInOut((t - keys[i - 1][0]) / (keys[i][0] - keys[i - 1][0])))
  }
  return keys[keys.length - 1][1]
}

const JOINED_R = prayingHand(-1)
const FOREHEAD = vec(0, 0.655, 0.115)
const LIPS = vec(0, 0.57, 0.125)
const CHEST = vec(0, 0.24, 0.13)
const LEFT_SHOULDER = vec(0.16, 0.37, 0.09)
const RIGHT_SHOULDER = vec(-0.16, 0.37, 0.09)
const LEFT_REST = vec(0.02, 0.13, 0.16)

const CROSS: HandKeys = [
  [0, JOINED_R],
  [0.6, FOREHEAD],
  [1.1, FOREHEAD],
  [1.6, CHEST],
  [2.0, CHEST],
  [2.5, LEFT_SHOULDER],
  [2.9, LEFT_SHOULDER],
  [3.4, RIGHT_SHOULDER],
  [3.8, RIGHT_SHOULDER],
  [4.4, JOINED_R],
]

const SMALL_CROSSES: HandKeys = [
  [0, JOINED_R],
  [0.6, FOREHEAD],
  [1.2, vec(0, 0.6, 0.12)],
  [1.7, LIPS],
  [2.2, vec(0, 0.51, 0.13)],
  [2.7, CHEST],
  [3.3, vec(0, 0.18, 0.14)],
  [4.0, JOINED_R],
]

function breastStrike(t: number): Vec3 {
  if (t < 0.4 || t > 3.6) return JOINED_R
  const beat = Math.abs(Math.sin(((t - 0.4) * Math.PI) / 1.05))
  return vec(-0.02, 0.26, 0.15 + 0.1 * beat)
}

function faithfulHands(gesture: FaithfulGesture | undefined, t: number): HandOverride {
  const local = t - SETTLE + 0.4
  if (!gesture || local < 0) return {}
  if (gesture === 'cruz') return { right: pathAt(CROSS, local), left: local < 4.4 ? LEFT_REST : undefined }
  if (gesture === 'evangelho') return { right: pathAt(SMALL_CROSSES, local), left: local < 4.0 ? LEFT_REST : undefined }
  if (gesture === 'peito') return { right: breastStrike(local), left: local < 3.6 ? LEFT_REST : undefined }
  if (gesture === 'paz') return { right: pathAt([[0, JOINED_R], [0.6, vec(-0.32, 0.18, 0.42)], [2.4, vec(-0.32, 0.18, 0.42)], [3.0, JOINED_R]], local) }
  return {}
}

function faithfulHead(gesture: FaithfulGesture | undefined, t: number): number {
  const local = t - SETTLE + 0.4
  if (gesture === 'inclina') return 0.45 * (easeInOut(local / 0.6) - easeInOut((local - 2.2) / 0.6))
  if (gesture === 'paz') return 0.25 * (easeInOut((local - 0.6) / 0.4) - easeInOut((local - 2.2) / 0.4))
  return 0
}

function faithfulAt(w: Window, t: number): BodyPose {
  const posture = pewPostureAt(w, t)
  const local = t - w.start
  const head = faithfulHead(w.stage.fiel, local)
  return bodyInPew({ ...posture, head: posture.head + head }, ROW_Z, PEW_X, faithfulHands(w.stage.fiel, local))
}

const SPOTS: Readonly<Record<Spot, { x: number; z: number; floor: number }>> = {
  altar: { x: 0, z: 3.95, floor: PLATFORM },
  cadeira: { x: 1.72, z: 2.55, floor: PLATFORM },
  ambao: { x: -1.75, z: 3.12, floor: PLATFORM },
}

interface Arms {
  readonly left: Vec3
  readonly right: Vec3
  readonly torso?: number
  readonly head?: number
  readonly host?: boolean
}

const JOINED: Arms = { left: prayingHand(1), right: prayingHand(-1) }
const ORANS: Arms = { left: vec(0.4, 0.4, 0.2), right: vec(-0.4, 0.4, 0.2) }
const GREETING: Arms = { left: vec(0.46, 0.3, 0.26), right: vec(-0.46, 0.3, 0.26) }
const BOOK: Arms = { left: vec(0.15, 0.1, 0.36), right: vec(-0.15, 0.1, 0.36), head: 0.35 }

function gestureArms(gesture: Gesture, local: number, length: number): Arms {
  const t = local / length
  switch (gesture) {
    case 'juntas':
      return { ...JOINED, head: 0.08 }
    case 'beijo': {
      const bow = easeInOut((t - 0.15) / 0.2) - easeInOut((t - 0.6) / 0.2)
      return { left: vec(0.22, 0.05 - 0.1 * bow, 0.32), right: vec(-0.22, 0.05 - 0.1 * bow, 0.32), torso: 0.55 * bow, head: 0.2 * bow }
    }
    case 'saudacao':
      return GREETING
    case 'orans':
      return { ...ORANS, head: 0.05 }
    case 'leitura':
      return BOOK
    case 'pregacao': {
      const wave = Math.sin(local * 2.2)
      return { left: vec(0.16, 0.1, 0.34), right: vec(-0.3 - 0.06 * wave, 0.3 + 0.05 * wave, 0.36), head: 0.05 }
    }
    case 'oferta': {
      const lift = easeInOut((t - 0.2) / 0.25) - easeInOut((t - 0.75) / 0.2)
      return { left: vec(0.06, 0.18 + 0.14 * lift, 0.38), right: vec(-0.06, 0.18 + 0.14 * lift, 0.38), host: true }
    }
    case 'epiclese':
      return { left: vec(0.12, 0.12, 0.5), right: vec(-0.12, 0.12, 0.5), head: 0.3, torso: 0.12 }
    case 'elevacao': {
      const up = easeInOut((t - 0.25) / 0.15) - easeInOut((t - 0.7) / 0.15)
      return { left: vec(0.04, 0.2 + 0.7 * up, 0.34 - 0.08 * up), right: vec(-0.04, 0.2 + 0.7 * up, 0.34 - 0.08 * up), head: 0.3 - 0.5 * up, host: true }
    }
    case 'doxologia': {
      const up = easeInOut((t - 0.15) / 0.2)
      return { left: vec(0.08, 0.2 + 0.4 * up, 0.36), right: vec(-0.08, 0.2 + 0.4 * up, 0.36), host: true }
    }
    case 'fracao':
      return { left: vec(0.05, 0.2, 0.4), right: vec(-0.05, 0.2, 0.4), head: 0.3, host: true }
    case 'ostensao':
      return { left: vec(0.05, 0.06, 0.38), right: vec(-0.03, 0.42, 0.4), host: true }
    case 'bencao': {
      const right = pathAt(
        [
          [0.6, vec(-0.12, 0.62, 0.4)],
          [1.4, vec(-0.12, 0.62, 0.4)],
          [2.2, vec(-0.12, 0.16, 0.42)],
          [2.8, vec(0.12, 0.4, 0.42)],
          [3.4, vec(-0.36, 0.4, 0.42)],
          [4.2, prayingHand(-1)],
        ],
        local,
      )
      return { left: vec(0.05, 0.22, 0.18), right }
    }
  }
}

function blendArms(a: Arms, b: Arms, k: number): Arms {
  return {
    left: mixVec(a.left, b.left, k),
    right: mixVec(a.right, b.right, k),
    torso: (a.torso ?? 0) + ((b.torso ?? 0) - (a.torso ?? 0)) * k,
    head: (a.head ?? 0) + ((b.head ?? 0) - (a.head ?? 0)) * k,
    host: k > 0.5 ? b.host : a.host,
  }
}

function standingAt(spot: Spot, arms: Arms): BodyPose {
  const s = SPOTS[spot]
  return makeBody({
    origin: { x: s.x, z: s.z },
    yaw: Math.PI,
    along: 0,
    hipY: STAND_HIP + s.floor,
    torsoPitch: arms.torso ?? 0,
    headPitch: arms.head ?? 0,
    leftAnkle: { z: 0, y: ANKLE_HEIGHT + s.floor },
    rightAnkle: { z: 0, y: ANKLE_HEIGHT + s.floor },
    leftHand: arms.left,
    rightHand: arms.right,
  })
}

function celebrantArms(w: Window, t: number): Arms {
  if (t < w.pew) return JOINED
  const local = t - w.pew
  const length = w.end - w.pew
  const target = gestureArms(w.stage.gesto, local, length)
  const into = easeInOut(local / 0.7)
  return blendArms(JOINED, target, into)
}

function lectorAt(w: Window): BodyPose | null {
  if (!w.stage.leitor) return null
  return standingAt('ambao', BOOK)
}

const SHOTS: Readonly<Record<ShotName, Shot>> = {
  banco: { position: vec(0.75, 1.72, ROW_Z + 1.55), target: vec(PEW_X + 0.05, 0.72, ROW_Z + 0.15), fov: 50 },
  altar: { position: vec(0.4, 2.2, 1.7), target: vec(0, 1.55, 3.95), fov: 44 },
  cadeira: { position: vec(0.1, 1.7, 0.75), target: vec(1.72, 1.4, 2.6), fov: 42 },
  ambao: { position: vec(-0.2, 1.7, 0.85), target: vec(-1.75, 1.4, 3.0), fov: 42 },
}

function windowAt(t: number): Window {
  return WINDOWS[stageIndexAt(t)]
}

function communionFrame(w: Window, t: number, seconds: number): Frame {
  const inner = communion.frame(COMMUNION_FROM + (t - w.pew))
  const [main, woman, priest] = inner.actors
  return { ...inner, actors: [main, priest, woman], shot: { ...inner.shot, position: drift(inner.shot.position, seconds, 0.3) } }
}

export function massFrameAt(seconds: number, vestment?: string): Frame {
  const t = wrap(seconds, DURATION)
  const w = windowAt(t)
  const fade = Math.max(cycleFade(t, DURATION), cutFade(t, w.start), cutFade(t, w.pew), cutFade(t, w.end))
  if (w.stage.comunhao && t >= w.pew) return { ...communionFrame(w, t, seconds), fade, vestment }
  const arms = celebrantArms(w, t)
  const shot = t < w.pew ? SHOTS.banco : SHOTS[w.stage.shot]
  return {
    actors: [faithfulAt(w, t), standingAt(w.stage.spot, arms), lectorAt(w)],
    shot: { ...shot, position: drift(shot.position, seconds, 0.3) },
    fade,
    hostVisible: arms.host ?? false,
    vestment,
  }
}

function captionFor(seconds: number): string {
  const t = wrap(seconds, DURATION)
  const w = windowAt(t)
  return captionAt(
    [
      { from: w.start, text: `${w.stage.nome}: ${w.stage.postura}` },
      { from: w.pew, text: w.stage.acao },
    ],
    t,
  )
}

export function stillAt(seconds: number): number {
  const w = windowAt(seconds)
  if (w.pew === w.start) return (w.pew + w.end) / 2
  return w.start + SETTLE + 0.2
}

export function massGuide(vestment?: string): Choreography {
  return {
    id: 'missa',
    duration: DURATION,
    staticTime: stillAt(0),
    cast: ['faithful', 'celebrant', 'woman'],
    frame: (seconds) => massFrameAt(seconds, vestment),
    caption: captionFor,
    stillAt,
    chapters: WINDOWS.map((w) => w.start),
  }
}
