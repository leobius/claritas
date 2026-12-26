import { useCallback, useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from 'react'
import { useCloud } from '../../cloud/client'
import type { Intention, ReactionKind } from '../../cloud/contract'
import { failureText, isGone } from '../../wall/failures'
import { createReactionQueue } from '../../wall/reactionQueue'
import { EMPTY_WALL, itemsOf, withCount, withFirstPage, withIntention, withNextPage, withoutIntention, withAnswer, withReaction, type Change, type FeedId, type WallState } from '../../wall/state'
import { wallStore } from '../../wall/store'
import { useRemote } from './useRemote'

const sendReaction = createReactionQueue()

export function useWallState(owner: string): WallState {
  const kept = useSyncExternalStore(wallStore.subscribe, wallStore.read, wallStore.read)
  useLayoutEffect(() => wallStore.enter(owner), [owner])
  return kept.owner === owner ? kept.wall : EMPTY_WALL
}

export type LoadStatus = 'abrindo' | 'pronto' | 'falhou'

interface FeedApi {
  readonly items: readonly Intention[]
  readonly status: LoadStatus
  readonly failure: string
  readonly hasMore: boolean
  readonly isLoadingMore: boolean
  readonly reload: () => void
  readonly loadMore: () => void
}

function answerFor(owner: string): (answer: Change) => void {
  const mark = wallStore.read().wall.done.length
  return (answer) => wallStore.change(owner, (current) => withAnswer(current, mark, answer))
}

function hasItems(owner: string, id: FeedId): boolean {
  const kept = wallStore.read()
  return kept.owner === owner && itemsOf(kept.wall, id).length > 0
}

export function useFeed(owner: string, id: FeedId): FeedApi {
  const { wall: api } = useCloud()
  const wall = useWallState(owner)
  const [failure, setFailure] = useState('')
  const [isLoadingMore, setIsLoadingMore] = useState(false)
  const { next, isReady } = wall.feeds[id]
  const mine = id === 'minhas'

  const loading = useRef(Promise.resolve())

  const read = useCallback(async () => {
    setFailure('')
    const keep = answerFor(owner)
    try {
      const page = await api.intentions({ mine })
      keep((current) => withFirstPage(current, id, page))
    } catch (error) {
      setFailure(failureText(error, hasItems(owner, id) ? 'atualizar' : 'abrir'))
    }
  }, [api, owner, id, mine])

  const load = useCallback(() => {
    loading.current = read()
    return loading.current
  }, [read])

  const loadMore = async () => {
    if (isLoadingMore) return
    setIsLoadingMore(true)
    await loading.current
    const { next: before } = wallStore.read().wall.feeds[id]
    const keep = answerFor(owner)
    try {
      const page = before && (await api.intentions({ before, mine }))
      if (page) keep((current) => withNextPage(current, id, page, before))
    } catch (error) {
      wallStore.tell(failureText(error, 'buscar-mais'))
    }
    setIsLoadingMore(false)
  }

  useFirstShow(load)

  const items = itemsOf(wall, id)
  const isFailed = failure !== '' && items.length === 0
  const status = isFailed ? 'falhou' : isReady ? 'pronto' : 'abrindo'
  return { items, status, failure, hasMore: next !== null, isLoadingMore, reload: () => void load(), loadMore: () => void loadMore() }
}

function useFirstShow(run: () => Promise<void>): void {
  const hasRun = useRef(false)
  useEffect(() => {
    if (hasRun.current) return
    hasRun.current = true
    void run()
  }, [run])
}

interface IntentionApi {
  readonly intention: Intention | undefined
  readonly status: LoadStatus | 'sumiu'
  readonly failure: string
  readonly reload: () => void
}

export function useIntention(owner: string, id: string): IntentionApi {
  const { wall: api } = useCloud()
  const intention = useWallState(owner).byId[id]
  const load = useCallback(async () => {
    const keep = answerFor(owner)
    try {
      const found = await api.intention(id)
      keep((current) => withIntention(current, found))
      return true
    } catch (error) {
      if (!isGone(error)) throw error
      wallStore.change(owner, (current) => withoutIntention(current, id))
      return false
    }
  }, [api, owner, id])
  const { value: isThere, failure, reload } = useRemote(load)
  const missing = isThere === undefined ? (failure ? 'falhou' : 'abrindo') : 'sumiu'
  return { intention, status: intention ? 'pronto' : missing, failure, reload }
}

export function useReact(owner: string, id: string): (kind: ReactionKind, isOn: boolean) => void {
  const { wall: api } = useCloud()
  return (kind, isOn) => {
    wallStore.change(owner, (current) => withReaction(current, id, kind, isOn))
    void sendReaction(`${owner}:${id}:${kind}`, isOn, (value) => api.react(id, kind, value)).then((result) => {
      if (result.kind === 'pronto') wallStore.change(owner, (current) => withCount(current, id, kind, result.count))
      if (result.kind !== 'falhou') return
      const isUndone = wallStore.read().wall.byId[id]?.minhas.includes(kind) === result.isOn
      if (isUndone) return
      wallStore.change(owner, (current) => withReaction(current, id, kind, result.isOn))
      wallStore.tell(failureText(result.error, kind))
    })
  }
}
