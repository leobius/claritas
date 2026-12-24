import { STRESSED_WORDS } from './latinStress'

const WORD = /[\p{L}\u0300-\u036f]+/gu
const DIPHTHONGS = /[ao]e|[æœ]/g
const RESPELLED: Readonly<Record<string, string>> = { incedo: 'incièdo', acceptabis: 'accieptàbis', resurrectio: 'resurrèctzio' }
const VOWEL = '[aeiouàèìòù]'
const SOUNDS: readonly (readonly [RegExp, string])[] = [
  [/j/g, 'i'],
  [/[ǽ]|œ\u0301|áe|óe/g, 'è'],
  [DIPHTHONGS, 'e'],
  [/ë/g, 'e'],
  [/ý/g, 'ì'],
  [/y/g, 'i'],
  [/ph/g, 'f'],
  [/xc(?=[eiéíǽ])/g, 'csc'],
  [/^(m[ií]|n[ií])h(?=i)/g, '$1ch'],
  [/ch(?![eiéí])/g, 'c'],
  [/(?<!c)h/g, ''],
  [/á/g, 'à'],
  [/é/g, 'è'],
  [/í/g, 'ì'],
  [/ó/g, 'ò'],
  [/ú/g, 'ù'],
  [new RegExp(`(?<![stx])t(?=[iì]${VOWEL})`, 'g'), 'z'],
]

export function plainLatin(word: string): string {
  return word.toLowerCase().replaceAll('ǽ', 'ae').replaceAll('æ', 'ae').replaceAll('œ', 'oe').normalize('NFD').replace(/\p{M}/gu, '').replaceAll('j', 'i')
}

const STRESSED = new Map(STRESSED_WORDS.map((word) => [plainLatin(word), word]))

export function hasStress(word: string): boolean {
  return STRESSED.has(plainLatin(word))
}

function wordSound(word: string): string {
  const plain = plainLatin(word)
  const spoken = RESPELLED[plain] ?? SOUNDS.reduce((text, [from, to]) => text.replace(from, to), STRESSED.get(plain) ?? word.toLowerCase())
  return /^\p{Lu}/u.test(word) ? spoken.charAt(0).toUpperCase() + spoken.slice(1) : spoken
}

export function latinSound(text: string): string {
  return text.replace(WORD, wordSound)
}
