import type { ChurchPlace } from '../storage/parish'
import { fold } from '../text/fold'

export interface Point {
  readonly lat: number
  readonly lon: number
}

export interface FoundChurch {
  readonly church: ChurchPlace
  readonly km?: number
}

interface Entry {
  readonly church: ChurchPlace
  readonly words: readonly string[]
  readonly rank: number
}

export type Directory = readonly Entry[]

type Row = readonly [id: string, nome: string, cidade: number, endereco: string, lat: number, lon: number, telefone: string]

export interface DirectoryFile {
  readonly cidades: readonly (readonly [string, string])[]
  readonly igrejas: readonly Row[]
}

export const RESULTS_MAX = 30
export const QUERY_MIN = 3

const NEARBY_KM = 60
const EARTH_KM = 6371
const RANKS: readonly RegExp[] = [/\b(paroquia|catedral|basilica)\b/, /\b(santuario|matriz)\b/, /\bigreja\b/]
const SHORT_FORMS: Readonly<Record<string, string>> = { nsa: 'nossa', nsra: 'nossa senhora', n: 'nossa', sra: 'senhora', sr: 'senhor', sto: 'santo', sta: 'santa', s: 'sao', st: 'santo' }
const LOOSE_WORDS: ReadonlySet<string> = new Set(['de', 'da', 'do', 'das', 'dos', 'e', 'em'])

function wordsOf(text: string): readonly string[] {
  return fold(text)
    .split(/[^a-z0-9]+/)
    .filter((word) => word !== '')
    .flatMap((word) => (SHORT_FORMS[word] ?? word).split(' '))
}

function rankOf(name: string): number {
  const folded = fold(name)
  const found = RANKS.findIndex((pattern) => pattern.test(folded))
  return found === -1 ? RANKS.length : found
}

export function readDirectory({ cidades, igrejas }: DirectoryFile): Directory {
  return igrejas.map(([id, nome, town, endereco, lat, lon, telefone]) => {
    const [cidade, uf] = cidades[town]
    return { church: { id, nome, endereco, cidade, uf, lat, lon, telefone }, words: wordsOf(`${nome} ${cidade} ${uf}`), rank: rankOf(nome) }
  })
}

export function searchChurches(directory: Directory, query: string): readonly FoundChurch[] {
  if (query.trim().length < QUERY_MIN) return []
  const wanted = wordsOf(query).filter((word) => !LOOSE_WORDS.has(word))
  if (wanted.length === 0) return []
  return directory
    .filter(({ words }) => wanted.every((start) => words.some((word) => word.startsWith(start))))
    .sort((a, b) => a.rank - b.rank || a.church.nome.localeCompare(b.church.nome, 'pt-BR'))
    .slice(0, RESULTS_MAX)
    .map(({ church }) => ({ church }))
}

function radians(degrees: number): number {
  return (degrees * Math.PI) / 180
}

export function distanceKm(a: Point, b: Point): number {
  const x = radians(b.lon - a.lon) * Math.cos(radians((a.lat + b.lat) / 2))
  return EARTH_KM * Math.hypot(x, radians(b.lat - a.lat))
}

export function nearestChurches(directory: Directory, here: Point): readonly FoundChurch[] {
  return directory
    .map(({ church }) => ({ church, km: distanceKm(here, church) }))
    .filter(({ km }) => km <= NEARBY_KM)
    .sort((a, b) => a.km - b.km)
    .slice(0, RESULTS_MAX)
}

export function distanceLabel(km: number): string {
  if (km < 1) return 'a menos de 1 km'
  return `a uns ${Math.round(km)} km`
}

export function placeLabel({ endereco, cidade, uf }: ChurchPlace): string {
  return [endereco, `${cidade}, ${uf}`].filter(Boolean).join(' · ')
}

export function mapLink(church: ChurchPlace): string {
  const query = [church.nome, church.endereco, `${church.cidade} - ${church.uf}`].filter(Boolean).join(', ')
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`
}

export function phoneLabel(phone: string): string {
  return `(${phone.slice(0, 2)}) ${phone.slice(2, -4)}-${phone.slice(-4)}`
}

let pending: Promise<Directory> | null = null

async function download(): Promise<Directory> {
  const response = await fetch('/dados/igrejas.json')
  if (!response.ok) throw new Error(`A lista de Igrejas não carregou: ${response.status}`)
  return readDirectory((await response.json()) as DirectoryFile)
}

export function loadDirectory(): Promise<Directory> {
  pending ??= download().catch((error: unknown) => {
    pending = null
    throw error
  })
  return pending
}
