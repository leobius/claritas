import type { CreditedTrack } from './types'

export const LITURGICAL = 'Canto litúrgico'

const CHRISTMAS_SONG = 'Canção de Natal'
const C = 'https://commons.wikimedia.org/wiki/File:'

const VERSE_STARTS = [11.3, 54.7, 98] as const
const LINES_IN_VERSE = 6
const LINE_SECONDS = 7.2

/** Quando cada linha da letra começa a ser tocada, medido na gravação. */
export const SILENT_NIGHT_LINES: readonly number[] = VERSE_STARTS.flatMap((start) => Array.from({ length: LINES_IN_VERSE }, (_, line) => start + line * LINE_SECONDS))

export const SILENT_NIGHT: CreditedTrack = {
  slug: 'noite-feliz',
  titulo: 'Noite feliz',
  tema: 'Áustria, 1818',
  sobre:
    'Foi cantada pela primeira vez na véspera do Natal de 1818, na Igreja de São Nicolau, em Oberndorf, na Áustria. O Padre Joseph Mohr escreveu a letra e tocou violão; Franz Gruber fez a melodia e cantou com ele.',
  temas: ['natal'],
  arquivo: '/musicas/noite-feliz.ogg',
  interprete: 'Richard M. S. Irwin, Hymns Without Words (volume ajustado)',
  licenca: 'CC BY-SA 4.0',
  fonte: `${C}HWW_Silent_Night.ogg`,
  duracao: 150,
  genero: CHRISTMAS_SONG,
}

export const CAROL_OF_THE_BELLS: CreditedTrack = {
  slug: 'carol-of-the-bells',
  titulo: 'Carol of the Bells',
  tema: 'Ucrânia',
  sobre:
    'Nasceu de uma cantiga de Ano-Novo da Ucrânia, em que uma andorinha anuncia um ano de fartura à família. Mykola Leontovych a escreveu para coro, e ela chegou aos Estados Unidos em 1922. A letra em inglês, com os sinos, veio em 1936. É música de festa, para ouvir em casa.',
  temas: ['natal'],
  arquivo: '/musicas/carol-of-the-bells.ogg',
  interprete: 'Banda da Força Aérea dos Estados Unidos (Band of the Rockies, 1993)',
  licenca: 'Domínio público',
  fonte: `${C}Carol_of_the_Bells_-_Concert_Band_-_United_States_Air_Force_Band_of_the_Rockies.mp3`,
  duracao: 165,
  genero: CHRISTMAS_SONG,
}

export const CAROLS: readonly CreditedTrack[] = [SILENT_NIGHT, CAROL_OF_THE_BELLS]

export function lineAt(starts: readonly number[], seconds: number): number {
  const last = starts.at(-1)
  if (last === undefined || seconds >= last + LINE_SECONDS) return -1
  return starts.findLastIndex((start) => start <= seconds)
}
