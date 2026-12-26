import type { ReactionCount } from '../cloud/contract'

export type ReactionResult =
  | { readonly kind: 'pronto'; readonly count: ReactionCount }
  | { readonly kind: 'falhou'; readonly isOn: boolean; readonly error: unknown }
  | { readonly kind: 'esperando' }

type Push = (isOn: boolean) => Promise<ReactionCount>
type Sent = { readonly count: ReactionCount } | { readonly error: unknown }

function attempt(push: Push, isOn: boolean): Promise<Sent> {
  return push(isOn).then(
    (count) => ({ count }),
    (error: unknown) => ({ error }),
  )
}

export function createReactionQueue(): (key: string, isOn: boolean, push: Push) => Promise<ReactionResult> {
  const wanted = new Map<string, boolean>()

  const deliver = async (key: string, isOn: boolean, confirmed: boolean, push: Push): Promise<ReactionResult> => {
    const sent = await attempt(push, isOn)
    const known = 'count' in sent ? isOn : confirmed
    const latest = wanted.get(key) ?? isOn
    if (latest !== isOn) return deliver(key, latest, known, push)
    return 'count' in sent ? { kind: 'pronto', count: sent.count } : { kind: 'falhou', isOn: known, error: sent.error }
  }

  return async (key, isOn, push) => {
    const isBusy = wanted.has(key)
    wanted.set(key, isOn)
    if (isBusy) return { kind: 'esperando' }
    const result = await deliver(key, isOn, !isOn, push)
    wanted.delete(key)
    return result
  }
}
