import { SALMOS } from '../../../prayers/data/salmos'
import type { ChantLyrics } from '../types'

const PSALM = SALMOS.find(({ id }) => id === 'salmo-50')
const LATIN = PSALM?.latim ?? []

const lyrics: ChantLyrics = {
  slug: 'miserere',
  palavra: {
    latim: 'cor mundum',
    sentido: 'Coração puro. O salmo não pede só que o pecado seja apagado: pede um coração novo, criado por Deus.',
  },
  estrofes: LATIN.map((la, verse) => [{ la, pt: PSALM?.texto[verse] ?? '' }]),
  fonte: `Salmo 50(51), na oração que já está em Orações. ${PSALM?.fonte ?? ''}`.trim(),
  nota: 'Coro, solistas e canto simples se revezam, um verso cada um. A gravação, feita na Catedral de Tlaxcala, no México, canta só alguns versos do salmo.',
}

export default lyrics
