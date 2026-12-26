import type { ChantLyrics } from '../types'

const lyrics: ChantLyrics = {
  slug: 'gloria',
  palavra: {
    latim: 'gloria',
    sentido: 'Glória: a honra que só Deus merece. As primeiras palavras são dos anjos, na noite em que Jesus nasceu (Lc 2,14).',
  },
  estrofes: [
    [
      { la: 'Gloria in excelsis Deo', pt: 'Glória a Deus nas alturas' },
      { la: 'et in terra pax hominibus bonae voluntatis.', pt: 'e paz na terra aos homens de boa vontade.' },
    ],
    [
      { la: 'Laudamus te, benedicimus te,', pt: 'Nós vos louvamos, nós vos bendizemos,' },
      { la: 'adoramus te, glorificamus te,', pt: 'nós vos adoramos, nós vos glorificamos,' },
      { la: 'gratias agimus tibi', pt: 'nós vos damos graças' },
      { la: 'propter magnam gloriam tuam,', pt: 'por vossa imensa glória,' },
    ],
    [
      { la: 'Domine Deus, Rex caelestis,', pt: 'Senhor Deus, Rei dos céus,' },
      { la: 'Deus Pater omnipotens.', pt: 'Deus Pai todo-poderoso.' },
    ],
    [
      { la: 'Domine Fili unigenite, Iesu Christe,', pt: 'Senhor, Filho unigênito, Jesus Cristo,' },
      { la: 'Domine Deus, Agnus Dei, Filius Patris,', pt: 'Senhor Deus, Cordeiro de Deus, Filho de Deus Pai,' },
    ],
    [
      { la: 'qui tollis peccata mundi, miserere nobis;', pt: 'vós que tirais o pecado do mundo, tende piedade de nós;' },
      { la: 'qui tollis peccata mundi, suscipe deprecationem nostram.', pt: 'vós que tirais o pecado do mundo, acolhei a nossa súplica.' },
      { la: 'Qui sedes ad dexteram Patris, miserere nobis.', pt: 'Vós que estais à direita do Pai, tende piedade de nós.' },
    ],
    [
      { la: 'Quoniam tu solus Sanctus,', pt: 'Porque só vós sois o Santo,' },
      { la: 'tu solus Dominus,', pt: 'só vós, o Senhor,' },
      { la: 'tu solus Altissimus, Iesu Christe,', pt: 'só vós, o Altíssimo, Jesus Cristo,' },
      { la: 'cum Sancto Spiritu,', pt: 'com o Espírito Santo,' },
      { la: 'in gloria Dei Patris. Amen.', pt: 'na glória de Deus Pai. Amém.' },
    ],
  ],
  fonte: 'Liber Usualis (Solesmes, 1961), p. 28 e 29, em archive.org. Tradução nossa, literal.',
  nota: 'É o Glória inteiro, da mesma Missa do Kyrie de Animuccia. Animuccia dirigia a música da Basílica de São Pedro no século XVI.',
}

export default lyrics
