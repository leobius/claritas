import { describe, expect, it } from 'vitest'
import { LATIN_SETS, latinMystery } from '../rosary/latinWords'
import { hasStress, latinSound, plainLatin } from './latinSound'
import { SPOKEN_PRAYERS } from './unrecorded'

const LONG = 3
const syllables = (word: string) =>
  plainLatin(word)
    .replace(/qu/g, 'q')
    .replace(/gu(?=[aeio])/g, 'g')
    .replace(/ae|oe|au/g, 'a')
    .replace(/(^|[aeou])i(?=[aeou])/g, '$1j')
    .match(/[aeiouy]/g)?.length ?? 0

describe('latim como a Igreja pronuncia', () => {
  it.each([
    ['Ave Maria, gratia plena, Dominus tecum.', 'Ave Marìa, gràzia plena, Dòminus tecum.'],
    ['Pater noster, qui es in caelis', 'Pater noster, qui es in celis'],
    ['Et ne nos inducas in tentationem', 'Et ne nos indùcas in tentaziònem'],
    ['Fiat mihi secundum verbum tuum.', 'Fiat michi secùndum verbum tuum.'],
    ['et nihil mihi deerit', 'et nichil michi dèerit'],
    ['Corpus Christi, salva me.', 'Corpus Cristi, salva me.'],
    ['hostiam vociferationis', 'òstiam vociferaziònis'],
    ['templum ejus', 'templum eius'],
    ['Asperges me hyssopo', 'Aspèrges me issòpo'],
    ['Sancte Michael Archangele', 'Sancte Mìcael Arcàngele'],
    ['Tibi Cherubim et Seraphim', 'Tibi Chèrubim et Sèrafim'],
    ['paenitet me', 'pènitet me'],
    ['a Domino Deo excelso', 'a Dòmino Deo ecscèlso'],
    ['Legem pone mihi', 'Lègem pone michi'],
    ['contristatus incedo', 'contristàtus incièdo'],
    ['Resurrectio', 'Resurrèctzio'],
    ['Iesu', 'Ièsu'],
    ['trahe nos', 'trae nos'],
  ])('%s', (written, spoken) => expect(latinSound(written)).toBe(spoken))

  it('toda palavra comprida das orações tem a sílaba forte marcada', () => {
    const mysteries = LATIN_SETS.flatMap((set) => [0, 1, 2, 3, 4].flatMap((index) => latinMystery(set, index)))
    const words = [...SPOKEN_PRAYERS.flatMap(({ latim = [] }) => latim), ...mysteries].flatMap((text) => text.match(/\p{L}+/gu) ?? [])
    expect([...new Set(words.filter((word) => syllables(word) >= LONG && !hasStress(word)))]).toEqual([])
  })
})
