import type { ChantLyrics } from '../types'

const lyrics: ChantLyrics = {
  slug: 'salve-regina',
  palavra: {
    latim: 'exsules',
    sentido: 'Exilados: gente longe de casa. É isso que "degredados" quer dizer na Salve-Rainha. O canto pede uma mãe para o caminho de volta.',
  },
  estrofes: [
    [
      { la: 'Salve, Regina, Mater misericordiae,', pt: 'Salve, Rainha, Mãe de misericórdia,' },
      { la: 'vita, dulcedo, et spes nostra, salve.', pt: 'vida, doçura e esperança nossa, salve!' },
    ],
    [
      { la: 'Ad te clamamus, exsules filii Hevae.', pt: 'A vós bradamos, os degredados filhos de Eva.' },
      { la: 'Ad te suspiramus, gementes et flentes', pt: 'A vós suspiramos, gemendo e chorando' },
      { la: 'in hac lacrimarum valle.', pt: 'neste vale de lágrimas.' },
    ],
    [
      { la: 'Eia ergo, advocata nostra,', pt: 'Eia, pois, advogada nossa,' },
      { la: 'illos tuos misericordes oculos', pt: 'esses vossos olhos misericordiosos' },
      { la: 'ad nos converte.', pt: 'a nós volvei.' },
    ],
    [
      { la: 'Et Iesum, benedictum fructum ventris tui, nobis post hoc exsilium ostende.', pt: 'E depois deste desterro mostrai-nos Jesus, bendito fruto do vosso ventre.' },
    ],
    [
      { la: 'O clemens,', pt: 'Ó clemente,' },
      { la: 'O pia,', pt: 'ó piedosa,' },
      { la: 'O dulcis Virgo Maria.', pt: 'ó doce sempre Virgem Maria.' },
    ],
  ],
  fonte: 'Liber Usualis (Solesmes, 1961), p. 279, em archive.org, e preces-latinae.org. O português é o da oração que já está em Orações.',
  nota: '"Bradamos" é "gritamos". "Eia, pois" é "vamos, então". "A nós volvei" é "virai para nós". E "desterro" é o mesmo que exílio: o tempo longe de casa.',
}

export default lyrics
