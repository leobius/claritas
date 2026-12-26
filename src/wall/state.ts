import type { Intention, IntentionPage, ReactionCount, ReactionKind } from '../cloud/contract'

export type FeedId = 'todas' | 'minhas'

export interface Feed {
  readonly ids: readonly string[]
  readonly next: string | null
  readonly isReady: boolean
}

export type Change = (wall: WallState) => WallState

export interface WallState {
  readonly byId: Readonly<Record<string, Intention>>
  readonly feeds: Readonly<Record<FeedId, Feed>>
  readonly done: readonly Change[]
}

const NEW_FEED: Feed = { ids: [], next: null, isReady: false }

export const EMPTY_WALL: WallState = { byId: {}, feeds: { todas: NEW_FEED, minhas: NEW_FEED }, done: [] }

const COUNTS = { coracao: 'coracoes', rezei: 'oracoes' } as const

function keep(state: WallState, items: readonly Intention[]): WallState {
  return { ...state, byId: { ...state.byId, ...Object.fromEntries(items.map((item) => [item.id, item])) } }
}

function withFeed(state: WallState, id: FeedId, feed: Feed): WallState {
  return { ...state, feeds: { ...state.feeds, [id]: feed } }
}

function doing(state: WallState, change: Change): WallState {
  const next = change(state)
  return next === state ? state : { ...next, done: [...state.done, change] }
}

export function withAnswer(state: WallState, mark: number, answer: Change): WallState {
  return state.done.slice(mark).reduce((wall, change) => change(wall), answer(state))
}

export function itemsOf(state: WallState, id: FeedId): readonly Intention[] {
  return state.feeds[id].ids.flatMap((item) => state.byId[item] ?? [])
}

export function withIntention(state: WallState, intention: Intention): WallState {
  return keep(state, [intention])
}

export function withFirstPage(state: WallState, id: FeedId, { itens, proximo }: IntentionPage): WallState {
  return withFeed(keep(state, itens), id, { ids: itens.map((item) => item.id), next: proximo, isReady: true })
}

export function withNextPage(state: WallState, id: FeedId, { itens, proximo }: IntentionPage, before: string): WallState {
  if (state.feeds[id].next !== before) return state
  const ids = [...new Set([...state.feeds[id].ids, ...itens.map((item) => item.id)])]
  return withFeed(keep(state, itens), id, { ids, next: proximo, isReady: true })
}

function onTopOf(state: WallState, intention: Intention): WallState {
  const onTop = ({ ids, ...feed }: Feed): Feed => (feed.isReady ? { ...feed, ids: [intention.id, ...ids.filter((id) => id !== intention.id)] } : { ...feed, ids })
  const known = state.byId[intention.id] ? state : withIntention(state, intention)
  return { ...known, feeds: { todas: onTop(state.feeds.todas), minhas: onTop(state.feeds.minhas) } }
}

export function withPublished(state: WallState, intention: Intention): WallState {
  return doing(state, (wall) => onTopOf(wall, intention))
}

function withoutWhere(state: WallState, isGone: (intention: Intention) => boolean): WallState {
  const byId = Object.fromEntries(Object.entries(state.byId).filter(([, intention]) => !isGone(intention)))
  const only = (feed: Feed): Feed => ({ ...feed, ids: feed.ids.filter((id) => id in byId) })
  return { ...state, byId, feeds: { todas: only(state.feeds.todas), minhas: only(state.feeds.minhas) } }
}

export function withoutIntention(state: WallState, id: string): WallState {
  return doing(state, (wall) => withoutWhere(wall, (intention) => intention.id === id))
}

export function withoutAuthor(state: WallState, authorId: string): WallState {
  return doing(state, (wall) => withoutWhere(wall, ({ autor }) => autor?.id === authorId))
}

function change(state: WallState, id: string, update: (intention: Intention) => Intention): WallState {
  const intention = state.byId[id]
  const next = intention && update(intention)
  return next === intention ? state : withIntention(state, next)
}

function withMark({ minhas }: Intention, kind: ReactionKind, isOn: boolean): readonly ReactionKind[] {
  const others = minhas.filter((item) => item !== kind)
  return isOn ? [...others, kind] : others
}

export function withReaction(state: WallState, id: string, kind: ReactionKind, isOn: boolean): WallState {
  const field = COUNTS[kind]
  const touch = (intention: Intention): Intention => {
    if (intention.minhas.includes(kind) === isOn) return intention
    return { ...intention, [field]: Math.max(0, intention[field] + (isOn ? 1 : -1)), minhas: withMark(intention, kind, isOn) }
  }
  return doing(state, (wall) => change(wall, id, touch))
}

export function withCount(state: WallState, id: string, kind: ReactionKind, count: ReactionCount): WallState {
  const field = COUNTS[kind]
  const settle = (intention: Intention): Intention => ({ ...intention, [field]: count[field], minhas: withMark(intention, kind, count.minhas.includes(kind)) })
  return doing(state, (wall) => change(wall, id, settle))
}

export function withCommentCount(state: WallState, id: string, comentarios: number): WallState {
  return change(state, id, (intention) => ({ ...intention, comentarios }))
}
