import type { ReactionKind } from '../../src/cloud/contract'
import type { PersonVisit, Visit } from './http/visit'
import { readCopy, saveCopy } from './people/copies'
import { deletePerson, readProfile, saveProfile } from './people/routes'
import { block, listBlocks, unblock } from './wall/blocks'
import { listComments, publishComment, removeComment } from './wall/comments'
import { listIntentions, publishIntention, readIntention, removeIntention } from './wall/intentions'
import { listReported, moderate } from './wall/moderation'
import { addReaction, removeReaction } from './wall/reactions'
import { report } from './wall/reports'

export type Need = 'conta' | 'perfil' | 'escrever' | 'publicar' | 'moderar'

interface RouteBase {
  readonly method: string
  readonly path: string
  readonly isCounted?: true
  readonly isUnlimited?: true
}

export type Route = RouteBase & (
  | { readonly needs: 'conta'; readonly handle: (visit: Visit) => Promise<Response> }
  | { readonly needs: Exclude<Need, 'conta'>; readonly handle: (visit: PersonVisit) => Promise<Response> }
)

const ID = ':id([\\da-f\\-]{36})'
const KINDS = Object.keys({ coracao: true, rezei: true } satisfies Record<ReactionKind, true>).join('|')
const REACTION = `/intencoes/${ID}/reacoes/:kind(${KINDS})`

const ROUTES: readonly Route[] = [
  { method: 'GET', path: '/eu', needs: 'conta', handle: readProfile },
  { method: 'PUT', path: '/eu', needs: 'conta', handle: saveProfile },
  { method: 'DELETE', path: '/eu', needs: 'conta', isUnlimited: true, handle: deletePerson },
  { method: 'GET', path: '/copia', needs: 'perfil', handle: readCopy },
  { method: 'PUT', path: '/copia', needs: 'perfil', isCounted: true, handle: saveCopy },
  { method: 'GET', path: '/intencoes', needs: 'perfil', handle: listIntentions },
  { method: 'POST', path: '/intencoes', needs: 'publicar', handle: publishIntention },
  { method: 'GET', path: `/intencoes/${ID}`, needs: 'perfil', handle: readIntention },
  { method: 'DELETE', path: `/intencoes/${ID}`, needs: 'perfil', handle: removeIntention },
  { method: 'PUT', path: REACTION, needs: 'escrever', isCounted: true, handle: addReaction },
  { method: 'DELETE', path: REACTION, needs: 'perfil', isCounted: true, handle: removeReaction },
  { method: 'GET', path: `/intencoes/${ID}/comentarios`, needs: 'perfil', handle: listComments },
  { method: 'POST', path: `/intencoes/${ID}/comentarios`, needs: 'publicar', handle: publishComment },
  { method: 'DELETE', path: `/comentarios/${ID}`, needs: 'perfil', handle: removeComment },
  { method: 'POST', path: '/denuncias', needs: 'escrever', isCounted: true, handle: report },
  { method: 'GET', path: '/bloqueios', needs: 'perfil', handle: listBlocks },
  { method: 'PUT', path: '/bloqueios', needs: 'perfil', isCounted: true, handle: block },
  { method: 'DELETE', path: `/bloqueios/${ID}`, needs: 'perfil', isCounted: true, handle: unblock },
  { method: 'GET', path: '/moderacao', needs: 'moderar', handle: listReported },
  { method: 'POST', path: '/moderacao', needs: 'moderar', handle: moderate },
]

const PATTERNS = ROUTES.map((route) => ({ route, pattern: new URLPattern({ pathname: route.path }) }))

export interface Match {
  readonly route: Route
  readonly params: Visit['params']
}

export function matchRoute(method: string, pathname: string): Match | null {
  for (const { route, pattern } of PATTERNS) {
    const match = route.method === method ? pattern.exec({ pathname }) : null
    if (match) return { route, params: match.pathname.groups }
  }
  return null
}
