import type { ChantLyrics } from '../types'

const lyrics: ChantLyrics = {
  slug: 'ave-maria',
  palavra: {
    latim: 'nunc',
    sentido: 'Agora. Antes de falar da morte, a oração fala de hoje: pede que Maria reze por nós neste minuto, do jeito que a gente está.',
  },
  estrofes: [
    [
      { la: 'Ave Maria, gratia plena,', pt: 'Ave Maria, cheia de graça,' },
      { la: 'Dominus tecum.', pt: 'o Senhor é convosco;' },
      { la: 'Benedicta tu in mulieribus,', pt: 'bendita sois vós entre as mulheres,' },
      { la: 'et benedictus fructus ventris tui, Iesus.', pt: 'e bendito é o fruto do vosso ventre, Jesus.' },
    ],
    [
      { la: 'Sancta Maria, Mater Dei,', pt: 'Santa Maria, Mãe de Deus,' },
      { la: 'ora pro nobis peccatoribus,', pt: 'rogai por nós, pecadores,' },
      { la: 'nunc et in hora mortis nostrae.', pt: 'agora e na hora de nossa morte.' },
      { la: 'Amen.', pt: 'Amém.' },
    ],
  ],
  fonte: 'Liber Usualis (Solesmes, 1961), p. 1861, em archive.org, e preces-latinae.org. O português é o da oração que já está em Orações.',
}

export default lyrics
