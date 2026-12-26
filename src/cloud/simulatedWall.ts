import type { WallApi } from './client'
import {
  INTENTION_LIFE_DAYS, LIMITS, PAGE_SIZE,
  type Author, type Block, type BlockInput, type Comment, type Intention, type ModerationInput, type Profile, type ReactionCount, type ReactionKind, type Reported, type ReportInput, type ReportReason, type ReportTarget,
} from './contract'
import { CloudError } from './errors'
import { SAMPLE_REQUESTS, type SampleRequest } from './simulatedRequests'
import { network, simulatedStore, type SimulatedStore } from './simulatedStore'

const HOUR_MS = 3_600_000
const DAY_MS = 24 * HOUR_MS
const KEY = 'mural'

interface KeptIntention {
  readonly id: string
  readonly texto: string
  readonly autor: Author
  readonly semNome: boolean
  readonly criadaEm: string
  readonly base: { readonly coracoes: number; readonly oracoes: number }
}

interface KeptComment {
  readonly id: string
  readonly pedido: string
  readonly texto: string
  readonly autor: Author
  readonly criadoEm: string
}

interface KeptReaction {
  readonly quem: string
  readonly pedido: string
  readonly tipo: ReactionKind
}

interface KeptReport {
  readonly quem: string
  readonly alvo: ReportTarget
  readonly id: string
  readonly razao: ReportReason
  readonly motivo?: string
}

interface KeptBlock extends Block {
  readonly quem: string
  readonly autorId: string
}

interface Wall {
  readonly pedidos: readonly KeptIntention[]
  readonly comentarios: readonly KeptComment[]
  readonly reacoes: readonly KeptReaction[]
  readonly denuncias: readonly KeptReport[]
  readonly bloqueios: readonly KeptBlock[]
  readonly suspensos: readonly string[]
}

const newId = () => crypto.randomUUID()
const isoAt = (ms: number) => new Date(ms).toISOString()

function sampleAuthor(nome: string): Author {
  return { id: `exemplo-${nome.toLowerCase()}`, nome }
}

function sampleIntention(sample: SampleRequest, index: number, now: number): KeptIntention {
  return {
    id: `exemplo-${index + 1}`,
    texto: sample.texto,
    autor: sampleAuthor(sample.nome),
    semNome: sample.semNome ?? false,
    criadaEm: isoAt(now - sample.horas * HOUR_MS),
    base: { coracoes: sample.coracoes, oracoes: sample.oracoes },
  }
}

function sampleComments(sample: SampleRequest, index: number, now: number): readonly KeptComment[] {
  return (sample.comentarios ?? []).map(({ nome, texto }, place) => ({
    id: `exemplo-${index + 1}-${place + 1}`,
    pedido: `exemplo-${index + 1}`,
    texto,
    autor: sampleAuthor(nome),
    criadoEm: isoAt(now - sample.horas * HOUR_MS + (place + 1) * 60_000),
  }))
}

function sampleReports(): readonly KeptReport[] {
  return [
    { quem: 'exemplo-clara', alvo: 'intencao', id: 'exemplo-9', razao: 'expoe-alguem' },
    { quem: 'exemplo-rita', alvo: 'intencao', id: 'exemplo-9', razao: 'outro', motivo: 'Acho que o amigo não sabe deste pedido.' },
    { quem: 'exemplo-ana', alvo: 'comentario', id: 'exemplo-1-1', razao: 'ofensa' },
  ]
}

function sampleWall(now: number): Wall {
  return {
    pedidos: SAMPLE_REQUESTS.map((sample, index) => sampleIntention(sample, index, now)),
    comentarios: SAMPLE_REQUESTS.flatMap((sample, index) => sampleComments(sample, index, now)),
    reacoes: [],
    denuncias: sampleReports(),
    bloqueios: [],
    suspensos: [],
  }
}

function cleanText(raw: string, { min, max }: { readonly min: number; readonly max: number }): string {
  const text = raw.trim()
  const size = [...text].length
  if (size < min || size > max) throw new CloudError('texto-invalido')
  return text
}

function countOf(wall: Wall, pedido: KeptIntention, me: string): ReactionCount {
  const here = wall.reacoes.filter((item) => item.pedido === pedido.id)
  return {
    coracoes: pedido.base.coracoes + here.filter((item) => item.tipo === 'coracao').length,
    oracoes: pedido.base.oracoes + here.filter((item) => item.tipo === 'rezei').length,
    minhas: here.filter((item) => item.quem === me).map((item) => item.tipo),
  }
}

function isHidden(wall: Wall, me: string, alvo: ReportTarget, id: string, autorId: string): boolean {
  const isBlocked = wall.bloqueios.some((item) => item.quem === me && item.autorId === autorId)
  return isBlocked || wall.denuncias.some((item) => item.quem === me && item.alvo === alvo && item.id === id)
}

function isAlive({ criadaEm }: KeptIntention): boolean {
  return Date.parse(criadaEm) + INTENTION_LIFE_DAYS * DAY_MS > Date.now()
}

function visibleComments(wall: Wall, pedido: string, me: string): readonly KeptComment[] {
  return wall.comentarios.filter((item) => item.pedido === pedido && !isHidden(wall, me, 'comentario', item.id, item.autor.id))
}

function toIntention(wall: Wall, pedido: KeptIntention, me: string): Intention {
  return {
    id: pedido.id,
    texto: pedido.texto,
    autor: pedido.semNome ? null : pedido.autor,
    criadaEm: pedido.criadaEm,
    acabaEm: isoAt(Date.parse(pedido.criadaEm) + INTENTION_LIFE_DAYS * DAY_MS),
    minha: pedido.autor.id === me,
    comentarios: visibleComments(wall, pedido.id, me).length,
    ...countOf(wall, pedido, me),
  }
}

function hidesAuthor(wall: Wall, { pedido, autor }: KeptComment): boolean {
  return wall.pedidos.some((item) => item.id === pedido && item.semNome && item.autor.id === autor.id)
}

function toComment(wall: Wall, comment: KeptComment, me: string): Comment {
  const { id, texto, autor, criadoEm } = comment
  return { id, texto, autor: hidesAuthor(wall, comment) ? null : autor, criadoEm, meu: autor.id === me }
}

function writtenToday(dates: readonly string[]): number {
  return dates.filter((date) => Date.now() - Date.parse(date) < DAY_MS).length
}

function withoutTarget(wall: Wall, alvo: ReportTarget, id: string): Wall {
  const denuncias = wall.denuncias.filter((item) => item.alvo !== alvo || item.id !== id)
  if (alvo === 'comentario') return { ...wall, denuncias, comentarios: wall.comentarios.filter((item) => item.id !== id) }
  return {
    ...wall,
    denuncias,
    pedidos: wall.pedidos.filter((item) => item.id !== id),
    comentarios: wall.comentarios.filter((item) => item.pedido !== id),
    reacoes: wall.reacoes.filter((item) => item.pedido !== id),
  }
}

interface Target {
  readonly texto: string
  readonly autor: Author
  readonly semNome: boolean
  readonly criadaEm: string
}

function targetOf(wall: Wall, alvo: ReportTarget, id: string): Target {
  const pedido = alvo === 'intencao' ? wall.pedidos.find((item) => item.id === id) : undefined
  if (pedido) return pedido
  const comentario = alvo === 'comentario' ? wall.comentarios.find((item) => item.id === id) : undefined
  if (!comentario) throw new CloudError('nao-encontrado')
  return { texto: comentario.texto, autor: comentario.autor, semNome: hidesAuthor(wall, comentario), criadaEm: comentario.criadoEm }
}

function reportedOf(wall: Wall): readonly Reported[] {
  const targets = new Map(wall.denuncias.map(({ alvo, id }) => [`${alvo}:${id}`, { alvo, id }]))
  return [...targets.values()]
    .map(({ alvo, id }) => {
      const { texto, autor, semNome, criadaEm } = targetOf(wall, alvo, id)
      const reports = wall.denuncias.filter((item) => item.alvo === alvo && item.id === id)
      return { alvo, id, texto, autorId: autor.id, autorNome: autor.nome, semNome, criadaEm, denuncias: reports.length, razoes: [...new Set(reports.map((item) => item.razao))], motivos: reports.flatMap(({ motivo }) => motivo?.trim() || []) }
    })
    .toSorted((a, b) => b.denuncias - a.denuncias)
}

function blockOf(wall: Wall, input: BlockInput, me: Profile): KeptBlock {
  const { autor, semNome } = targetOf(wall, input.alvo, input.id)
  return { id: newId(), quem: me.id, autorId: autor.id, nome: semNome ? null : autor.nome, desde: isoAt(Date.now()) }
}

function afterModeration(wall: Wall, { alvo, id, decisao }: ModerationInput): Wall {
  const { autor } = targetOf(wall, alvo, id)
  if (decisao === 'manter') return { ...wall, denuncias: wall.denuncias.filter((item) => item.alvo !== alvo || item.id !== id) }
  const cleared = withoutTarget(wall, alvo, id)
  return decisao === 'apagar' ? cleared : { ...cleared, suspensos: [...new Set([...cleared.suspensos, autor.id])] }
}

export function simulatedWall(whoAmI: () => Profile, isEmailConfirmed: () => boolean, store: SimulatedStore = simulatedStore()): WallApi {
  const read = (): Wall => store.read<Wall>(KEY, sampleWall(Date.now()))
  const change = (update: (wall: Wall) => Wall) => {
    const next = update(read())
    store.write(KEY, next)
    return next
  }
  const enter = async (): Promise<Profile> => {
    await network()
    return whoAmI()
  }
  const enterToWrite = async (): Promise<Profile> => {
    const me = await enter()
    if (read().suspensos.includes(me.id)) throw new CloudError('suspenso')
    if (!isEmailConfirmed()) throw new CloudError('email-nao-confirmado')
    return me
  }
  const enterToModerate = async (): Promise<Profile> => {
    const me = await enter()
    if (!me.modera) throw new CloudError('sem-permissao')
    return me
  }
  const find = (id: string): KeptIntention => {
    const pedido = read().pedidos.find((item) => item.id === id && isAlive(item))
    if (!pedido) throw new CloudError('nao-encontrado')
    return pedido
  }

  return {
    intentions: async ({ before, mine = false }) => {
      const me = await enter()
      const wall = read()
      const all = wall.pedidos.filter((item) => isAlive(item) && (mine ? item.autor.id === me.id : !isHidden(wall, me.id, 'intencao', item.id, item.autor.id)))
      const start = before ? all.findIndex((item) => item.id === before) + 1 : 0
      const page = all.slice(start, start + PAGE_SIZE)
      const hasMore = start + PAGE_SIZE < all.length
      return { itens: page.map((item) => toIntention(wall, item, me.id)), proximo: hasMore ? page[page.length - 1].id : null }
    },
    intention: async (id) => {
      const me = await enter()
      return toIntention(read(), find(id), me.id)
    },
    publish: async ({ texto, semNome }) => {
      const me = await enterToWrite()
      const text = cleanText(texto, LIMITS.intencao)
      const mine = read().pedidos.filter((item) => item.autor.id === me.id)
      if (writtenToday(mine.map((item) => item.criadaEm)) >= LIMITS.intencoesPorDia) throw new CloudError('muitos-pedidos')
      const pedido: KeptIntention = { id: newId(), texto: text, autor: { id: me.id, nome: me.nome }, semNome, criadaEm: isoAt(Date.now()), base: { coracoes: 0, oracoes: 0 } }
      return toIntention(change((wall) => ({ ...wall, pedidos: [pedido, ...wall.pedidos] })), pedido, me.id)
    },
    removeIntention: async (id) => {
      const me = await enter()
      if (find(id).autor.id !== me.id && !me.modera) throw new CloudError('sem-permissao')
      change((wall) => withoutTarget(wall, 'intencao', id))
    },
    react: async (id, tipo, isOn) => {
      const me = await enter()
      const pedido = find(id)
      const others = read().reacoes.filter((item) => item.quem !== me.id || item.pedido !== id || item.tipo !== tipo)
      const wall = change((current) => ({ ...current, reacoes: isOn ? [...others, { quem: me.id, pedido: id, tipo }] : others }))
      return countOf(wall, pedido, me.id)
    },
    comments: async (id) => {
      const me = await enter()
      find(id)
      const wall = read()
      return visibleComments(wall, id, me.id).map((item) => toComment(wall, item, me.id))
    },
    comment: async (id, texto) => {
      const me = await enterToWrite()
      find(id)
      const text = cleanText(texto, LIMITS.comentario)
      const mine = read().comentarios.filter((item) => item.autor.id === me.id)
      if (writtenToday(mine.map((item) => item.criadoEm)) >= LIMITS.comentariosPorDia) throw new CloudError('muitos-pedidos')
      const comentario: KeptComment = { id: newId(), pedido: id, texto: text, autor: { id: me.id, nome: me.nome }, criadoEm: isoAt(Date.now()) }
      const wall = change((current) => ({ ...current, comentarios: [...current.comentarios, comentario] }))
      return toComment(wall, comentario, me.id)
    },
    removeComment: async (id) => {
      const me = await enter()
      if (targetOf(read(), 'comentario', id).autor.id !== me.id && !me.modera) throw new CloudError('sem-permissao')
      change((wall) => withoutTarget(wall, 'comentario', id))
    },
    report: async ({ alvo, id, razao, motivo }: ReportInput) => {
      const me = await enter()
      targetOf(read(), alvo, id)
      change((wall) => {
        const isRepeated = wall.denuncias.some((item) => item.quem === me.id && item.alvo === alvo && item.id === id)
        return isRepeated ? wall : { ...wall, denuncias: [...wall.denuncias, { quem: me.id, alvo, id, razao, motivo }] }
      })
    },
    block: async (input) => {
      const me = await enter()
      const added = blockOf(read(), input, me)
      change((wall) => {
        const isRepeated = wall.bloqueios.some((item) => item.quem === me.id && item.autorId === added.autorId)
        return isRepeated ? wall : { ...wall, bloqueios: [...wall.bloqueios, added] }
      })
    },
    blocks: async () => {
      const me = await enter()
      return read().bloqueios.filter((item) => item.quem === me.id).map(({ id, nome, desde }) => ({ id, nome, desde }))
    },
    unblock: async (id) => {
      const me = await enter()
      change((wall) => ({ ...wall, bloqueios: wall.bloqueios.filter((item) => item.id !== id || item.quem !== me.id) }))
    },
    reported: async () => {
      await enterToModerate()
      return reportedOf(read())
    },
    moderate: async (input) => {
      await enterToModerate()
      change((wall) => afterModeration(wall, input))
    },
  }
}

export function isSuspended(id: string, store: SimulatedStore = simulatedStore()): boolean {
  return store.read<Wall | null>(KEY, null)?.suspensos.includes(id) ?? false
}

export function forgetPerson(id: string, store: SimulatedStore = simulatedStore()): void {
  const wall = store.read<Wall>(KEY, sampleWall(Date.now()))
  const mine = wall.pedidos.filter((item) => item.autor.id === id).reduce((current, item) => withoutTarget(current, 'intencao', item.id), wall)
  store.write(KEY, {
    ...mine,
    comentarios: mine.comentarios.filter((item) => item.autor.id !== id),
    reacoes: mine.reacoes.filter((item) => item.quem !== id),
    denuncias: mine.denuncias.filter((item) => item.quem !== id),
    bloqueios: mine.bloqueios.filter((item) => item.quem !== id),
  })
}
